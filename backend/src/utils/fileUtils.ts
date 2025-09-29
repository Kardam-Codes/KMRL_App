import path from "path";
import fs from "fs";

export const fileUtils = {
  getFileExtension(filename: string) {
    return path.extname(filename).toLowerCase();
  },

  saveTempFile(buffer: Buffer, filename: string) {
    const tempPath = path.join(__dirname, "../../tmp", filename);
    fs.writeFileSync(tempPath, buffer);
    return tempPath;
  },
};
