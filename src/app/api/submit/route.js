import { MongoClient } from "mongodb";
import { uploadJobApplicationFile } from "../../../lib/cloudinary";

async function fileFromFormEntry(file) {
  if (!file || typeof file.arrayBuffer !== "function") return null;
  const ab = await file.arrayBuffer();
  const buffer = Buffer.from(ab);
  const name = file.name || "resume.pdf";
  const type = file.type || "application/pdf";
  return { buffer, name, type, size: buffer.length };
}

export async function POST(req) {
  let client;
  try {
    let body;
    let resumeUpload = null;
    let attachmentsUpload = null;

    const contentType = (req.headers.get("content-type") || "").toLowerCase();
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      body = {};
      const stringFields = [
        "formType", "fullName", "email", "phone", "targetRole", "linkedin", "experienceDomain", "submittedAt",
        "applicantLegalName", "previousStipend", "expectedStipend", "pastInternTenure", "highlight",
        "fresherPresence", "fresherWorkHours", "currentCTC", "expectedCTC", "totalCareerExp", "githubLinks",
        "experiencedPresence", "experiencedWorkHours", "presenceConstraintsText", "workHoursConstraintsText",
      ];
      for (const f of stringFields) {
        const v = form.get(f);
        if (v !== null) body[f] = String(v);
      }
      const rc = form.get("referenceCheck");
      if (rc) {
        try { body.referenceCheck = JSON.parse(rc); } catch (e) { body.referenceCheck = {}; }
      }

      resumeUpload = await fileFromFormEntry(form.get("resume"));
      if (resumeUpload) {
        body.resume = { name: resumeUpload.name, type: resumeUpload.type, size: resumeUpload.size };
      }

      attachmentsUpload = await fileFromFormEntry(form.get("attachments"));
      if (attachmentsUpload) {
        body.attachments = { name: attachmentsUpload.name, type: attachmentsUpload.type, size: attachmentsUpload.size };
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
    const db = client.db();
    const col = db.collection("applications");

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
      if (!body.expectedStipend || !String(body.expectedStipend).trim()) {
        errors.expectedStipend = "Expected Stipend is required";
      }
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
      } else if (resumeUpload && resumeUpload.size > RESUME_MAX_BYTES) {
        errors.resume = errors.resume || "File is too large — max 5 MB";
      } else if (!resumeUpload && body.resume.data) {
        // Legacy JSON/base64 submissions
        const base64Length = String(body.resume.data).split(",").pop().length;
        const approxBytes = Math.floor(base64Length * 0.75);
        if (approxBytes > RESUME_MAX_BYTES) {
          errors.resume = errors.resume || "File is too large — max 5 MB";
        }
      } else if (!resumeUpload && !body.resume.url && !body.resume.publicId && !body.resume.data) {
        errors.resume = errors.resume || "Master Resume (PDF) is required";
      }
    }

    if (Object.keys(errors).length) {
      return new Response(JSON.stringify({ error: "Validation failed", fieldErrors: errors }), { status: 400 });
    }

    // Upload resume to Cloudinary (dashboard expects name/url/publicId/type)
    if (resumeUpload) {
      try {
        body.resume = await uploadJobApplicationFile({
          buffer: resumeUpload.buffer,
          filename: resumeUpload.name,
          mimeType: resumeUpload.type,
        });
        console.log("[/api/submit] Cloudinary resume publicId:", body.resume.publicId);
      } catch (uploadErr) {
        console.error("[/api/submit] Cloudinary resume upload failed:", uploadErr);
        return new Response(
          JSON.stringify({ error: "Failed to upload resume. Please try again." }),
          { status: 500 }
        );
      }
    } else if (body.resume?.data && !body.resume?.url) {
      // Legacy path: base64 already in body — upload then strip data
      try {
        const raw = String(body.resume.data);
        const base64 = raw.includes(",") ? raw.split(",").pop() : raw;
        body.resume = await uploadJobApplicationFile({
          buffer: Buffer.from(base64, "base64"),
          filename: body.resume.name || "resume.pdf",
          mimeType: "application/pdf",
        });
      } catch (uploadErr) {
        console.error("[/api/submit] Cloudinary legacy resume upload failed:", uploadErr);
        return new Response(
          JSON.stringify({ error: "Failed to upload resume. Please try again." }),
          { status: 500 }
        );
      }
    }

    if (attachmentsUpload) {
      try {
        body.attachments = await uploadJobApplicationFile({
          buffer: attachmentsUpload.buffer,
          filename: attachmentsUpload.name,
          mimeType: attachmentsUpload.type,
        });
      } catch (uploadErr) {
        console.error("[/api/submit] Cloudinary attachments upload failed:", uploadErr);
        return new Response(
          JSON.stringify({ error: "Failed to upload attachments. Please try again." }),
          { status: 500 }
        );
      }
    }

    // Never persist raw base64 alongside Cloudinary metadata
    if (body.resume?.data) delete body.resume.data;
    if (body.attachments?.data) delete body.attachments.data;
    if (body.resume?.size != null) delete body.resume.size;
    if (body.attachments?.size != null) delete body.attachments.size;

    const result = await col.insertOne(body);
    console.log("[/api/submit] db:", db.databaseName, "insertedId:", result.insertedId);

    const saved = await col.findOne({ _id: result.insertedId });
    const copy = { ...saved, _id: String(saved._id), checked: !!saved.checked };
    if (copy.resume) {
      copy.resume = {
        name: copy.resume.name,
        url: copy.resume.url,
        publicId: copy.resume.publicId,
        type: copy.resume.type,
      };
    }
    if (copy.attachments) {
      copy.attachments = {
        name: copy.attachments.name,
        url: copy.attachments.url,
        publicId: copy.attachments.publicId,
        type: copy.attachments.type,
      };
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
