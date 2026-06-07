// Hooks pour neutraliser les checks Java de root
const suspiciousPaths = [
  "/system/bin/su", "/system/xbin/su", "/sbin/su", "/system/su",
  "/system/bin/failsafe/su", "/data/local/xbin/su", "/data/local/bin/su",
  "/data/local/su", "/system/sd/xbin/su", "/usr/bin/su",
  "/system/app/Superuser.apk", "/system/app/SuperSU.apk",
  "/system/bin/busybox", "/system/xbin/busybox"
];

function lc(s){ try { return (""+s).toLowerCase(); } catch(_) { return ""; } }

Java.perform(function () {
  // 1) Build.TAGS -> Force 'release-keys'
  try {
    const Build = Java.use('android.os.Build');
    // On utilise defineProperty sur le wrapper de classe Frida pour intercepter l'accès au champ static
    Object.defineProperty(Build, 'TAGS', {
        get: function() {
            console.log('[+] Intercepted Build.TAGS read');
            return 'release-keys';
        }
    });
    console.log('[+] Build.TAGS hook installé');
  } catch (e) {
    console.log('[-] Build.TAGS hook failed, attempting direct value set');
    try {
        Java.use('android.os.Build').TAGS.value = "release-keys";
    } catch(e2) {}
  }

  // 2) File.exists() -> Dire "false" pour les chemins suspects
  try {
    const File = Java.use('java.io.File');
    File.exists.implementation = function () {
      const p = this.getAbsolutePath();
      if (suspiciousPaths.indexOf(p) !== -1) {
        console.log('[+] File.exists bypass:', p);
        return false;
      }
      return this.exists();
    };
  } catch (e) { console.log('[-] File.exists hook failed:', e); }

  // 3) Runtime.exec -> Bloquer su/which/busybox
  try {
    const Runtime = Java.use('java.lang.Runtime');
    const JString = Java.use('java.lang.String');
    const StringArray = Java.use('[Ljava.lang.String;');

    function isSuspicious(cmd) {
        const s = lc(cmd);
        return s.includes('su') || s.includes('busybox') || s.includes('superuser');
    }

    // Hook Runtime.exec overloads
    const exec = Runtime.exec.overload('java.lang.String');
    exec.implementation = function (cmd) {
      if (isSuspicious(cmd)) {
        console.log('[+] Blocked Runtime.exec(String):', cmd);
        return this.exec(JString.$new("echo"));
      }
      return this.exec(cmd);
    };

    const execArray = Runtime.exec.overload('[Ljava.lang.String;');
    execArray.implementation = function (arr) {
      let jsCmdStr = "";
      if (arr && arr.length !== undefined) {
          for (let i = 0; i < arr.length; i++) {
              jsCmdStr += arr[i] + " ";
          }
      }
      if (isSuspicious(jsCmdStr)) {
        console.log('[+] Blocked Runtime.exec(String[]):', jsCmdStr);
        const repl = StringArray.$new(1);
        repl[0] = JString.$new('echo');
        return this.exec(repl);
      }
      return this.exec(arr);
    };

    console.log('[+] Runtime.exec hooks installés');
  } catch (e) { console.log('[-] Runtime.exec hooks failed:', e); }

  console.log('[+] Bypass Java Root Detection prêt');
});
