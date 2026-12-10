const fs = require("fs");
const path = require("path");

exports.default = async function (context) {
  if (context.electronPlatformName !== "linux") return;

  const appOutDir = context.appOutDir;
  const binName = context.packager.executableName;
  const binPath = path.join(appOutDir, binName);
  const realBinPath = path.join(appOutDir, `${binName}.bin`);

  fs.renameSync(binPath, realBinPath);
  fs.writeFileSync(
    binPath,
    `#!/bin/sh\nDIR="$(dirname "$(readlink -f "$0")")"\nexec "$DIR/${binName}.bin" --no-sandbox "$@"\n`
  );
  fs.chmodSync(binPath, 0o755);
  fs.chmodSync(realBinPath, 0o755);
};
