import { mkdir, readFile, writeFile, unlink } from "fs/promises";
import path from "path";
import { put, del } from "@vercel/blob";
import { v4 as uuidv4 } from "uuid";

export interface FileStorageService {
  save(
    buffer: Buffer,
    fileName: string,
    folderId: string
  ): Promise<{ filePath: string }>;
  get(filePath: string): Promise<Buffer>;
  delete(filePath: string): Promise<void>;
}

class LocalFileStorage implements FileStorageService {
  private baseDir: string;

  constructor() {
    this.baseDir = process.env.UPLOAD_DIR ?? "./uploads";
  }

  async save(buffer: Buffer, fileName: string, folderId: string) {
    const dir = path.join(this.baseDir, folderId);
    await mkdir(dir, { recursive: true });
    const safeName = `${uuidv4()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const filePath = path.join(dir, safeName);
    await writeFile(filePath, buffer);
    return { filePath };
  }

  async get(filePath: string) {
    return readFile(filePath);
  }

  async delete(filePath: string) {
    await unlink(filePath).catch(() => undefined);
  }
}

class VercelBlobStorage implements FileStorageService {
  async save(buffer: Buffer, fileName: string, folderId: string) {
    const safeName = `${folderId}/${uuidv4()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const blob = await put(safeName, buffer, { access: "public" });
    return { filePath: blob.url };
  }

  async get(filePath: string) {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error("Failed to fetch file from blob storage");
    }
    return Buffer.from(await response.arrayBuffer());
  }

  async delete(filePath: string) {
    await del(filePath).catch(() => undefined);
  }
}

export function getFileStorage(): FileStorageService {
  // Vercel Blob: legacy token or newer store + OIDC (BLOB_STORE_ID)
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) {
    return new VercelBlobStorage();
  }
  return new LocalFileStorage();
}
