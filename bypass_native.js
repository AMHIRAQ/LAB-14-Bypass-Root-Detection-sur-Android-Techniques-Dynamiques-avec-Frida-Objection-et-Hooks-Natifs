// Bloquer les appels libc (natifs) vers des fichiers liés au root
const SUS = [
  '/system/bin/su', '/system/xbin/su', '/sbin/su', '/system/su',
  '/system/bin/failsafe/su', '/data/local/xbin/su', '/data/local/bin/su',
  '/data/local/su', '/system/sd/xbin/su', '/usr/bin/su',
  '/system/bin/busybox', '/system/xbin/busybox',
  '/proc/mounts', '/proc/self/mounts'
];

function isSus(ptrPath) {
  try {
    const p = ptrPath.readCString();
    if (!p) return false;
    // Vérification exacte et partielle pour les chemins
    for (let s of SUS) {
        if (p === s || p.indexOf(s) !== -1) return true;
    }
    return false;
  } catch(_) { return false; }
}

function hookLibc(name, pathArgIndex) {
  const libcName = "libc.so";
  const addr = Module.findExportByName(libcName, name) || Module.findExportByName(null, name);
  if (!addr) return console.log('[*] Export introuvable:', name);

  Interceptor.attach(addr, {
    onEnter(args) {
      const pArg = pathArgIndex >= 0 ? args[pathArgIndex] : null;
      if (pArg && isSus(pArg)) {
        this.block = true;
        this.path = pArg.readCString();
      }
    },
    onLeave(retval) {
      if (this.block) {
        console.log('[+] Blocked native', name, 'on', this.path);
        // On retourne -1 pour simuler une erreur (fichier non trouvé)
        retval.replace(ptr(-1));
      }
    }
  });
  console.log('[+] Hooked native', name);
}

// Liste des fonctions libc à hooker pour intercepter les accès fichiers
hookLibc('open', 0);
hookLibc('openat', 1);
hookLibc('access', 0);
hookLibc('stat', 0);
hookLibc('lstat', 0);
hookLibc('__xstat', 1); // Variantes sur certains systèmes
hookLibc('fopen', 0);
