// Runs after "cap sync": adds install permission (for in-app updates) and a
// small full-screen plugin that hides Android's status and navigation bars.
const fs = require("fs");
const man = "android/app/src/main/AndroidManifest.xml";
if (fs.existsSync(man)) {
  let x = fs.readFileSync(man, "utf8");
  if (!x.includes("REQUEST_INSTALL_PACKAGES")) {
    x = x.replace("</manifest>", '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n</manifest>');
    fs.writeFileSync(man, x);
  }
}
const dir = "android/app/src/main/java/com/flipbook/reader/";
if (fs.existsSync(dir)) {
  fs.writeFileSync(dir + "ImmersivePlugin.java", `package com.flipbook.reader;

import android.app.Activity;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Immersive")
public class ImmersivePlugin extends Plugin {
    @PluginMethod
    public void set(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        final Activity a = getActivity();
        a.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(a.getWindow(), a.getWindow().getDecorView());
                if (on) {
                    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    c.hide(WindowInsetsCompat.Type.systemBars());
                } else {
                    c.show(WindowInsetsCompat.Type.systemBars());
                }
            }
        });
        call.resolve();
    }
}
`);
  fs.writeFileSync(dir + "MainActivity.java", `package com.flipbook.reader;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ImmersivePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
`);
}

// Show the version name from package.json in Android's app info.
const gr = "android/app/build.gradle";
if (fs.existsSync(gr)) {
  const v = JSON.parse(fs.readFileSync("package.json", "utf8")).version;
  let g = fs.readFileSync(gr, "utf8");
  g = g.replace(/versionName\s+"[^"]*"/, 'versionName "' + v + '"');
  fs.writeFileSync(gr, g);
}
