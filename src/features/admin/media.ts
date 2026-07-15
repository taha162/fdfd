import "server-only";

import { imageSize } from "image-size";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // mirrors the bucket file_size_limit

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export type PreparedUpload = {
  bytes: Uint8Array;
  contentType: string;
  /** Random collision-proof file name with the correct extension. */
  fileName: string;
  width: number;
  height: number;
};

export type UploadValidation =
  { ok: true; upload: PreparedUpload } | { ok: false; error: string };

/**
 * Validates an uploaded image and extracts its intrinsic dimensions —
 * required by the schema so the frontend can reserve layout space
 * (zero CLS). Mirrors the bucket's server-side MIME and size limits.
 */
export async function prepareImageUpload(
  value: FormDataEntryValue | null,
): Promise<UploadValidation> {
  if (!(value instanceof File) || value.size === 0) {
    return { ok: false, error: "Choose an image file to upload." };
  }
  if (value.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Images must be 10 MB or smaller." };
  }

  const extension = EXTENSION_BY_MIME[value.type];
  if (!extension) {
    return { ok: false, error: "Use JPEG, PNG, WebP or AVIF images." };
  }

  const bytes = new Uint8Array(await value.arrayBuffer());

  let width: number;
  let height: number;
  try {
    const dimensions = imageSize(bytes);
    if (!dimensions.width || !dimensions.height)
      throw new Error("no dimensions");
    width = dimensions.width;
    height = dimensions.height;
  } catch {
    return {
      ok: false,
      error: "Could not read the image — the file may be corrupted.",
    };
  }

  return {
    ok: true,
    upload: {
      bytes,
      contentType: value.type,
      fileName: `${crypto.randomUUID()}.${extension}`,
      width,
      height,
    },
  };
}
