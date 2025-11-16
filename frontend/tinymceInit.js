import fse from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tinymceLink = path.join(__dirname, "node_modules", "tinymce");
// 🧠 Resolve real path from symlink (pnpm workaround)
const tinymceSrc = fse.realpathSync(tinymceLink);
const tinymceDest = path.join(__dirname, "public", "tinymce");

// Make sure destination is clean
if (fse.existsSync(tinymceDest)) {
  const stat = fse.statSync(tinymceDest);
  if (!stat.isDirectory()) {
    fse.removeSync(tinymceDest);
  }
}

fse.ensureDirSync(tinymceDest);
fse.emptyDirSync(tinymceDest);

// ✅ Copy resolved real folder
fse.copySync(tinymceSrc, tinymceDest, { overwrite: true });

console.log("✅ TinyMCE assets copied to /public/tinymce");
