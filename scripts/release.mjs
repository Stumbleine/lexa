import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { strict as assert } from "node:assert";
import { zipSync, unzipSync } from "fflate";

const read = file => readFileSync(file, "utf8");
const git = (...args) => execFileSync("git", args, {encoding:"utf8"}).trim();
const manifest = JSON.parse(read("dist/manifest.json"));
const version = JSON.parse(read("package.json")).version;
assert.equal(manifest.version, version);
assert.deepEqual(manifest.permissions.sort(), ["activeTab", "scripting", "storage"]);
for (const key of ["host_permissions","content_scripts","background","externally_connectable"]) {
  assert.ok(!(key in manifest), "Review permission change: " + key);
}
assert.equal(git("status", "--porcelain"), "", "Commit reviewed changes before packaging");
const revision = git("rev-parse", "HEAD");
const prefix = "Lexa-" + version;
const folder = "release/" + prefix;
mkdirSync(folder, {recursive:true});
const hashes = [];
function publish(name, data) {
  const filename = prefix + name;
  writeFileSync(folder + "/" + filename, data);
  hashes.push(createHash("sha256").update(data).digest("hex") + "  " + filename);
}
function archive(name, files) {
  const bytes = zipSync(files, {level:9, mtime:new Date(2026,0,1)});
  const extracted = unzipSync(bytes);
  for (const [key, value] of Object.entries(files)) {
    assert.ok(Buffer.from(value).equals(extracted[key]), key);
  }
  publish(name, bytes);
}
const notices = read("LICENSE") + "\nPreact\n" + read("node_modules/preact/LICENSE") +
  "\n" + read("node_modules/vite/LICENSE.md").split("# Licenses of bundled dependencies")[0];
const files = {};
for (const entry of readdirSync("dist",{recursive:true,withFileTypes:true})) {
  if (entry.isDirectory()) continue;
  const file = (entry.parentPath + "/" + entry.name).replaceAll("\\","/").replace(/^dist\//,"");
  assert.ok(entry.isFile() && /^(manifest\.json|popup\.(html|js|css)|content\.(js|css)|playground\.html|assets\/playground-[\w-]+\.(css|js)|reading\.svg|icons\/(icon\d+\.png|lexa\.svg))$/.test(file), file);
  files[file] = readFileSync("dist/" + file);
}
for (const file of ["popup.html","content.js","content.css","playground.html",...Object.values(manifest.icons), ...Object.values(manifest.action.default_icon)]) {
  assert.ok(files[file], file);
}
for (const file of ["LICENSE","PRIVACY.md","SECURITY.md","PERMISSIONS.md","INSTALL.md","CHANGELOG.md"]) {
  files[file] = readFileSync(file);
}
files["NOTICES.txt"] = Buffer.from(notices);
files["REVISION.txt"] = Buffer.from(revision + "\n");
archive("-extension.zip",files);
const source = {};
for (const file of git("ls-files","-z").split("\0").filter(Boolean)) {
  assert.ok(/^(src|public|scripts|tests)\/|^(LICENSE|\.gitignore|[A-Z]+\.md|[\w.-]+\.(html|json|ts))$/.test(file), file);
  source[file] = execFileSync("git",["show","HEAD:" + file]);
}
source["REVISION.txt"] = files["REVISION.txt"];
archive("-source.zip",source);

// Self-contained demo. No external scripts, styles, network requests or fonts.
const data = (file, type) => "data:image/" + type + ";base64," + files[file].toString("base64");
const icon = data("icons/icon32.png","png");
let html = files["playground.html"].toString();
const asset = ext => files[html.match(new RegExp('/(assets/playground-[\\w-]+\\.' + ext + ')'))[1]].toString();
const js = asset("js").replaceAll("/reading.svg",data("reading.svg","svg+xml")).replaceAll("/icons/icon32.png",icon);
const css = asset("css");
const digest = createHash("sha256").update(js).digest("base64");
assert.ok(!/<\/script/i.test(js) && !/<\/style/i.test(css));
html = html.replace("/icons/icon32.png",icon)
  .replace(/<script .*?<\/script>/, () => '<script type="module">' + js + '</script>')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace("<title>", () => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${digest}'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"><title>`);
publish("-Playground.html",html + "\n<!--\n" + notices.replaceAll("--","—") + "\n-->");
writeFileSync(folder + "/SHA256SUMS.txt", hashes.join("\n") + "\n");
console.log(folder, revision, hashes);
