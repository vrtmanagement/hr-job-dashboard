import { MongoClient } from "mongodb";

export async function POST(req) {
  let client;
  try {
    // support both application/json and multipart/form-data (FormData)
    let body;
    const contentType = (req.headers.get("content-type") || "").toLowerCase();
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      body = {};
      // simple string fields
      const stringFields = ["formType","fullName","email","phone","targetRole","linkedin","experienceDomain","submittedAt","applicantLegalName","previousStipend","expectedStipend","pastInternTenure","highlight","fresherPresence","fresherWorkHours","currentCTC","expectedCTC","totalCareerExp","githubLinks","experiencedPresence","experiencedWorkHours","presenceConstraintsText","workHoursConstraintsText"];
      for (const f of stringFields) {
        const v = form.get(f);
        if (v !== null) body[f] = String(v);
      }
      // referenceCheck (JSON string)
      const rc = form.get("referenceCheck");
      if (rc) {
        try { body.referenceCheck = JSON.parse(rc); } catch (e) { body.referenceCheck = {}; }
      }
      // files: resume and attachments
      const resumeFile = form.get("resume");
      if (resumeFile && typeof resumeFile.arrayBuffer === "function") {
        const ab = await resumeFile.arrayBuffer();
        const buffer = Buffer.from(ab);
        const mime = resumeFile.type || "application/pdf";
        body.resume = { name: resumeFile.name || "resume.pdf", data: `data:${mime};base64,${buffer.toString("base64")}` };
      }
      const attachmentsFile = form.get("attachments");
      if (attachmentsFile && typeof attachmentsFile.arrayBuffer === "function") {
        const ab2 = await attachmentsFile.arrayBuffer();
        const buffer2 = Buffer.from(ab2);
        const mime2 = attachmentsFile.type || "application/pdf";
        body.attachments = { name: attachmentsFile.name || "attachments.pdf", data: `data:${mime2};base64,${buffer2.toString("base64")}` };
      }
    } else {
      body = await req.json();
    }
    const envNames = ["MONGO_URL", "MONGODB_URI", "MONGO_URI", "DATABASE_URL", "NEXT_PUBLIC_MONGO_URL"];
    const usedEnvName = envNames.find((n) => process.env[n]);
    const mongoUrl = usedEnvName ? process.env[usedEnvName] : undefined;
    if (!mongoUrl) {
      return new Response(
        JSON.stringify({
          error:
            "No MongoDB connection string found. Set one of the environment variables: " +
            envNames.join(", ") +
            " (e.g. in .env.local) and restart the server.",
        }),
        { status: 500 }
      );
    }

    const masked = typeof mongoUrl === "string" ? (mongoUrl.length > 40 ? mongoUrl.slice(0, 20) + "..." + mongoUrl.slice(-10) : mongoUrl) : "<unknown>";
    console.log("[/api/submit] using env:", usedEnvName, "value:", masked);

    client = new MongoClient(mongoUrl, { serverApi: { version: "1" } });
    await client.connect();
    // Use the default database from the connection string so we write where the URI points.
    const db = client.db();
    const col = db.collection("applications");

    // Server-side validation
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!body.formType || !["fresher", "experienced"].includes(body.formType)) {
      errors.formType = "Please select whether you have prior professional experience";
    }

    if (!body.fullName || typeof body.fullName !== "string" || !body.fullName.trim()) {
      errors.fullName = "Full Name is required";
    } else if (!/^[A-Za-z]/.test(body.fullName.trim())) {
      errors.fullName = "Name must start with a letter";
    }
    if (!body.email || typeof body.email !== "string" || !body.email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(body.email.trim())) {
      errors.email = "Enter a valid email address";
    }
    if (!body.phone || typeof body.phone !== "string" || !body.phone.trim()) {
      errors.phone = "Phone is required";
    } else {
      const digits = String(body.phone).replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        errors.phone = "Enter a valid phone number";
      }
    }
    if (!body.targetRole || typeof body.targetRole !== "string" || !body.targetRole.trim()) {
      errors.targetRole = "Target Role is required";
    }
    if (body.formType === "experienced") {
      if (!body.referenceCheck || !body.referenceCheck.reportingManager || !body.referenceCheck.reportingManager.managerName) {
        errors.reportingManager = "Reporting Manager Name is required for experienced applicants";
      }
      if (!body.referenceCheck || !body.referenceCheck.hrDept || !body.referenceCheck.hrDept.hrName) {
        errors.hrDept = "HR Lead Name is required for experienced applicants";
      }
      // additional required experienced fields
      if (!body.referenceCheck || !body.referenceCheck.reportingManager || !body.referenceCheck.reportingManager.directPhone || !String(body.referenceCheck.reportingManager.directPhone).trim()) {
        errors.reportingManagerDirectPhone = "Reporting Manager Direct Phone is required";
      }
      if (!body.referenceCheck || !body.referenceCheck.hrDept || !body.referenceCheck.hrDept.hrPhone || !String(body.referenceCheck.hrDept.hrPhone).trim()) {
        errors.hrDeptPhone = "HR Dept Phone is required";
      }
      if (!body.totalCareerExp || !String(body.totalCareerExp).trim()) {
        errors.totalCareerExp = "Total Career Experience is required";
      }
      if (!body.experiencedPresence || !String(body.experiencedPresence).trim()) {
        errors.experiencedPresence = "Office presence selection is required";
      } else if (String(body.experiencedPresence).trim() === "constraints") {
        if (!body.presenceConstraintsText || !String(body.presenceConstraintsText).trim()) {
          errors.experiencedPresenceDetails = "Please describe your constraints";
        } else if (String(body.presenceConstraintsText).trim().length > 250) {
          errors.experiencedPresenceDetails = "Maximum 250 characters allowed";
        }
      }
      if (!body.experiencedWorkHours || !String(body.experiencedWorkHours).trim()) {
        errors.experiencedWorkHours = "Work hours selection is required";
      } else if (String(body.experiencedWorkHours).trim() === "constraints") {
        if (!body.workHoursConstraintsText || !String(body.workHoursConstraintsText).trim()) {
          errors.experiencedWorkHoursDetails = "Please describe your constraints";
        } else if (String(body.workHoursConstraintsText).trim().length > 250) {
          errors.experiencedWorkHoursDetails = "Maximum 250 characters allowed";
        }
      }
      // additional experienced required fields (title, work emails, CTCs, linkedin)
      if (!body.referenceCheck || !body.referenceCheck.reportingManager || !body.referenceCheck.reportingManager.title || !String(body.referenceCheck.reportingManager.title).trim()) {
        errors.reportingManagerTitle = "Reporting Manager Title is required";
      }
      if (!body.referenceCheck || !body.referenceCheck.reportingManager || !body.referenceCheck.reportingManager.workEmail || !String(body.referenceCheck.reportingManager.workEmail).trim()) {
        errors.reportingManagerWorkEmail = "Reporting Manager Work Email is required";
      }
      if (!body.referenceCheck || !body.referenceCheck.hrDept || !body.referenceCheck.hrDept.hrTitle || !String(body.referenceCheck.hrDept.hrTitle).trim()) {
        errors.hrDeptTitle = "HR Dept Title is required";
      }
      if (!body.referenceCheck || !body.referenceCheck.hrDept || !body.referenceCheck.hrDept.hrEmail || !String(body.referenceCheck.hrDept.hrEmail).trim()) {
        errors.hrDeptEmail = "HR Dept Email is required";
      }
      if (!body.currentCTC || !String(body.currentCTC).trim()) {
        errors.currentCTC = "Current CTC is required";
      }
      if (!body.expectedCTC || !String(body.expectedCTC).trim()) {
        errors.expectedCTC = "Expected CTC is required";
      }
    }

    if (body.formType === "fresher") {
      if (!body.fresherPresence || !String(body.fresherPresence).trim()) {
        errors.fresherPresence = "Office presence selection is required";
      } else if (String(body.fresherPresence).trim() === "constraints") {
        if (!body.presenceConstraintsText || !String(body.presenceConstraintsText).trim()) {
          errors.fresherPresenceDetails = "Please describe your constraints";
        } else if (String(body.presenceConstraintsText).trim().length > 250) {
          errors.fresherPresenceDetails = "Maximum 250 characters allowed";
        }
      }
      if (!body.fresherWorkHours || !String(body.fresherWorkHours).trim()) {
        errors.fresherWorkHours = "Work hours selection is required";
      } else if (String(body.fresherWorkHours).trim() === "constraints") {
        if (!body.workHoursConstraintsText || !String(body.workHoursConstraintsText).trim()) {
          errors.fresherWorkHoursDetails = "Please describe your constraints";
        } else if (String(body.workHoursConstraintsText).trim().length > 250) {
          errors.fresherWorkHoursDetails = "Maximum 250 characters allowed";
        }
      }
    }

    // Common requirements for all applicants
    const linkedinRegex = /^(https?:\/\/)?([\w-]+\.)?linkedin\.com\/.+/i;
    if (!body.linkedin || !String(body.linkedin).trim()) {
      errors.linkedin = errors.linkedin || "LinkedIn Link is required";
    } else if (!linkedinRegex.test(String(body.linkedin).trim())) {
      errors.linkedin = errors.linkedin || "Enter a valid LinkedIn profile URL";
    }

    const RESUME_MAX_BYTES = 5 * 1024 * 1024;
    if (!body.resume || !body.resume.name) {
      errors.resume = errors.resume || "Master Resume (PDF) is required";
    } else {
      if (!/\.pdf$/i.test(body.resume.name)) {
        errors.resume = errors.resume || "Only PDF files are accepted";
      } else if (body.resume.data) {
        const base64Length = String(body.resume.data).split(",").pop().length;
        const approxBytes = Math.floor(base64Length * 0.75);
        if (approxBytes > RESUME_MAX_BYTES) {
          errors.resume = errors.resume || "File is too large — max 5 MB";
        }
      }
    }

    if (Object.keys(errors).length) {
      return new Response(JSON.stringify({ error: "Validation failed", fieldErrors: errors }), { status: 400 });
    }

    // Log whether resume/attachments binary data is present (helps debug missing resume)
    try {
      console.log("[/api/submit] resume present:", !!body.resume, "resume.data length:", body.resume && body.resume.data ? String(body.resume.data).length : 0);
      console.log("[/api/submit] attachments present:", !!body.attachments, "attachments.data length:", body.attachments && body.attachments.data ? String(body.attachments.data).length : 0);
    } catch (e) {
      console.warn("[/api/submit] error logging resume presence:", e);
    }
    const result = await col.insertOne(body);
    console.log("[/api/submit] db:", db.databaseName, "insertedId:", result.insertedId);

    // fetch the stored document so we can echo back what was actually saved
    const saved = await col.findOne({ _id: result.insertedId });
    const copy = { ...saved, _id: String(saved._id), checked: !!saved.checked };
    // include resume and attachments as-is (they may contain base64 data)
    if (copy.resume && copy.resume.data) {
      copy.resume = { name: copy.resume.name, data: copy.resume.data };
    } else if (copy.resume) {
      copy.resume = { name: copy.resume.name };
    }
    if (copy.attachments && copy.attachments.data) {
      copy.attachments = { name: copy.attachments.name, data: copy.attachments.data };
    } else if (copy.attachments) {
      copy.attachments = { name: copy.attachments.name };
    }

    return new Response(
      JSON.stringify({
        success: true,
        insertedId: String(result.insertedId),
        db: db.databaseName,
        usedEnv: usedEnvName,
        application: copy,
      }),
      { status: 200 }
    );
  } catch (err) {
    console.error("API /api/submit error:", err);
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 });
  } finally {
    try {
      if (client) await client.close();
    } catch (closeErr) {
      console.error("Error closing MongoDB client:", closeErr);
    }
  }
}


