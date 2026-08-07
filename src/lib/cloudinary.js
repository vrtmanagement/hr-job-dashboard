import { v2 as cloudinary } from "cloudinary";

const FOLDER = "vrt-dashboard/job-applications";

function ensureConfigured() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error(
      "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
    );
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
}

function sanitizeBaseName(filename) {
  const base = String(filename || "resume")
    .replace(/\.pdf$/i, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "")
    .slice(0, 80);
  return base || "resume";
}

/**
 * Upload a PDF buffer to Cloudinary (raw) and return dashboard-compatible metadata.
 */
export async function uploadJobApplicationFile({ buffer, filename, mimeType }) {
  ensureConfigured();

  const safeName = sanitizeBaseName(filename);
  const publicId = `${FOLDER}/${safeName}_${Date.now()}.pdf`;
  const dataUri = `data:${mimeType || "application/pdf"};base64,${buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    resource_type: "raw",
    public_id: publicId,
    overwrite: false,
  });

  return {
    name: filename || "resume.pdf",
    url: result.secure_url || result.url,
    publicId: result.public_id,
    type: mimeType || "application/pdf",
  };
}
