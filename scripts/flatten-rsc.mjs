import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");

function walkAndCopy(dir) {
  if (!fs.existsSync(dir)) return 0;
  let copied = 0;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      // Flatten isi folder __next.<segment>/.../*.txt ke __next.<segment>....txt
      const files = listFiles(fullPath);
      for (const filePath of files) {
        const rel = path.relative(dir, filePath);
        const flatName = rel.split(path.sep).join(".");
        const targetPath = path.join(dir, flatName);
        if (!fs.existsSync(targetPath)) {
          fs.copyFileSync(filePath, targetPath);
          copied++;
        }
      }
    } else {
      copied += walkAndCopy(fullPath);
    }
  }
  return copied;
}

function listFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...listFiles(fullPath));
    else results.push(fullPath);
  }
  return results;
}

const total = walkAndCopy(outDir);
console.log(`flatten-rsc: copied ${total} RSC payload file(s).`);