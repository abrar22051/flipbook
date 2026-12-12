// Runs after "cap sync": lets the app open Android's installer for updates.
const fs = require("fs");
const f = "android/app/src/main/AndroidManifest.xml";
if (fs.existsSync(f)) {
  let x = fs.readFileSync(f, "utf8");
  if (!x.includes("REQUEST_INSTALL_PACKAGES")) {
    x = x.replace("</manifest>", '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n</manifest>');
    fs.writeFileSync(f, x);
  }
}
