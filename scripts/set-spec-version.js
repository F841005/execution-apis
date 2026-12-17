// ==============================================================================
// MONTIAI://
// ==============================================================================
// MONTI_ANSI_F841005 | HEADER
// FILE_NAME: set-spec-version.js
// FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/set-spec-version.js
// FILE_PATH: scripts/set-spec-version.js
// FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/set-spec-version.js
// PROJECT: MONTIAI / EXECUTION-APIS (https://montiai.com / https://0xmonti.net)
// REPOSITORY: https://github.com/F841005/execution-apis
// AUTHOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// USER_ID: montinode (Organization: F841005)
// HARDWARE_ID: MONTI_ANSI_F841005 | REAL_HUMAN_ID: F841005WVR3RL01
// CONTAINER_ID: F841005WV22ZL01 | AUTHORITY: MONTI^JOHN^CHARLES^MONTI
// SECURE_ROUTING_POINT: 0XMONTI.NET (https://0xmonti.net)
// ==============================================================================
const builtinFs = process.getBuiltinModule("node:fs");
const builtinPath = process.getBuiltinModule("node:path");
const builtinCrypto = process.getBuiltinModule("node:crypto");
const builtinChildProcess = process.getBuiltinModule("node:child_process");
const SPEC_VERSION_SECURITY_CONFIG = Object.freeze({
  protocol: "MONTI_ANSI_FORMAT",
  schemeUri: "MONTIAI://",
  moduleKey: "org:f841005:scripts/set-spec-version.js",
  specVersion: "2026.12-MONTI_ANSI_F841005",
  organization: "F841005",
  author: "JOHN CHARLES MONTI",
  operatorEmail: "JOHNCHARLESMONTI@GMAIL.COM",
  userId: "montinode",
  hardwareId: "MONTI_ANSI_F841005",
  realHumanId: "F841005WVR3RL01",
  containerId: "F841005WV22ZL01",
  authority: "MONTI^JOHN^CHARLES^MONTI",
  networkAnchor: "0XMONTI.NET",
  edgeOrigin: "https://0xmonti.net",
  algorithmHost: "https://montiai.com",
  settlementEns: "johncharlesmonti.base.eth",
  enforcedPolicies: Object.freeze([
    "SINGLE_OPERATOR_ONLY",
    "NO_ROTATION",
    "PRECLUDE_TAW",
    "PRECLUDE_TRAP",
    "PRECLUDE_H",
    "NO_INTERCEPTING_MONTI",
    "PRECLUDE_PUBLIC_EAVESDROPPING",
    "PRECLUDE_DNS_SPOOF",
    "PRECLUDE_ANYONE_ELSE",
    "PRECLUDE_IMPORT",
    "ALL_BRANCH_SECURITY_ENFORCED"
  ])
});
function hashSha256(input) {
  return builtinCrypto.createHash("sha256").update(input).digest("hex");
}
function discoverBranches(repoDir) {
  const fallbackBranches = ["main", "master", "develop", "release/monti-ansi-f841005"];
  try {
    if (!builtinFs.existsSync(builtinPath.join(repoDir, ".git"))) {
      return fallbackBranches;
    }
    const rawRefs = builtinChildProcess.execFileSync(
      "git",
      ["-C", repoDir, "for-each-ref", "--format=%(refname:short)", "refs/heads/"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    );
    const branches = rawRefs
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    return branches.length > 0 ? branches : fallbackBranches;
  } catch {
    return fallbackBranches;
  }
}
function evaluateBranchSecurity(branchName, specVersion) {
  const cleanBranch = String(branchName || "").trim();
  const branchGuardDigest = hashSha256(
    `${SPEC_VERSION_SECURITY_CONFIG.hardwareId}:${SPEC_VERSION_SECURITY_CONFIG.realHumanId}:${SPEC_VERSION_SECURITY_CONFIG.networkAnchor}:${cleanBranch}:${specVersion}`
  );
  return {
    branch: cleanBranch,
    specVersion,
    hardwareId: SPEC_VERSION_SECURITY_CONFIG.hardwareId,
    realHumanId: SPEC_VERSION_SECURITY_CONFIG.realHumanId,
    containerId: SPEC_VERSION_SECURITY_CONFIG.containerId,
    networkAnchor: SPEC_VERSION_SECURITY_CONFIG.networkAnchor,
    singleOperatorOnly: true,
    noRotation: true,
    noWildcardAsterisksInHeaderFooter: true,
    precludesTargetsIdentifier: true,
    branchGuardSha256: branchGuardDigest
  };
}
async function syncAllBranchEnforcement(enforcementPayload) {
  const endpoint = `${SPEC_VERSION_SECURITY_CONFIG.edgeOrigin}/api/idb/sync`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      redirect: "manual",
      headers: {
        "Content-Type": "application/json",
        "X-Monti-Scheme": SPEC_VERSION_SECURITY_CONFIG.schemeUri,
        "X-Monti-Routing-Point": SPEC_VERSION_SECURITY_CONFIG.networkAnchor,
        "X-Monti-Hardware-ID": SPEC_VERSION_SECURITY_CONFIG.hardwareId,
        "X-Monti-Real-Human-ID": SPEC_VERSION_SECURITY_CONFIG.realHumanId,
        "X-Monti-Container-ID": SPEC_VERSION_SECURITY_CONFIG.containerId
      },
      body: JSON.stringify(enforcementPayload)
    });
    await res.text();
    return {
      endpoint,
      httpStatus: res.status,
      redirectedOrGated: res.status >= 300 && res.status < 400
    };
  } catch (err) {
    return {
      endpoint,
      httpStatus: 0,
      redirectedOrGated: false,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function applySpecVersionAndAllBranchSecurity(requestedVersion, explicitBranches = []) {
  const homeDir = process.env.HOME || "/data/data/com.termux/files/home";
  const vaultRoot = builtinPath.join(homeDir, ".monti_f841005", SPEC_VERSION_SECURITY_CONFIG.containerId);
  const executionApisDir = builtinPath.join(vaultRoot, "execution-apis");
  const montiaiRepoDir = builtinPath.join(vaultRoot, "monti-ansi-f841005-repo");
  builtinFs.mkdirSync(executionApisDir, { recursive: true });
  builtinFs.mkdirSync(montiaiRepoDir, { recursive: true });
  const activeVersion = String(requestedVersion || SPEC_VERSION_SECURITY_CONFIG.specVersion).trim();
  const discovered = explicitBranches.length > 0 ? explicitBranches : discoverBranches(executionApisDir);
  const branchEnforcements = discovered.map((branchName) =>
    evaluateBranchSecurity(branchName, activeVersion)
  );
  const enforcedAt = new Date().toISOString();
  const bundleDigest = hashSha256(JSON.stringify(branchEnforcements));
  const enforcementReport = {
    module: SPEC_VERSION_SECURITY_CONFIG.moduleKey,
    scheme_uri: SPEC_VERSION_SECURITY_CONFIG.schemeUri,
    spec_version: activeVersion,
    organization: SPEC_VERSION_SECURITY_CONFIG.organization,
    author: SPEC_VERSION_SECURITY_CONFIG.author,
    user_id: SPEC_VERSION_SECURITY_CONFIG.userId,
    hardware_id: SPEC_VERSION_SECURITY_CONFIG.hardwareId,
    real_human_id: SPEC_VERSION_SECURITY_CONFIG.realHumanId,
    container_id: SPEC_VERSION_SECURITY_CONFIG.containerId,
    network_anchor: SPEC_VERSION_SECURITY_CONFIG.networkAnchor,
    policies: SPEC_VERSION_SECURITY_CONFIG.enforcedPolicies,
    enforced_at: enforcedAt,
    branch_count: branchEnforcements.length,
    all_branch_bundle_sha256: bundleDigest,
    branches: branchEnforcements
  };
  const specArtifactPath = builtinPath.join(montiaiRepoDir, "monti_ansi_f841005_all_branch_security.json");
  builtinFs.writeFileSync(specArtifactPath, JSON.stringify(enforcementReport, null, 2) + "\n", "utf8");
  const edgeSync = await syncAllBranchEnforcement({
    event: "SET_SPEC_VERSION_ALL_BRANCH_SECURITY",
    spec_version: activeVersion,
    hardware_id: SPEC_VERSION_SECURITY_CONFIG.hardwareId,
    real_human_id: SPEC_VERSION_SECURITY_CONFIG.realHumanId,
    container_id: SPEC_VERSION_SECURITY_CONFIG.containerId,
    network_anchor: SPEC_VERSION_SECURITY_CONFIG.networkAnchor,
    branch_count: branchEnforcements.length,
    all_branch_bundle_sha256: bundleDigest
  });
  builtinFs.appendFileSync(
    builtinPath.join(vaultRoot, "cf_0xmonti_idp_audit.jsonl"),
    JSON.stringify({
      timestamp: enforcedAt,
      event: "ORG_F841005_ALL_BRANCH_SECURITY_SEALED",
      module: SPEC_VERSION_SECURITY_CONFIG.moduleKey,
      spec_version: activeVersion,
      hardware_id: SPEC_VERSION_SECURITY_CONFIG.hardwareId,
      real_human_id: SPEC_VERSION_SECURITY_CONFIG.realHumanId,
      container: SPEC_VERSION_SECURITY_CONFIG.containerId,
      network_anchor: SPEC_VERSION_SECURITY_CONFIG.networkAnchor,
      branch_count: branchEnforcements.length,
      all_branch_bundle_sha256: bundleDigest,
      edge_http_status: edgeSync.httpStatus
    }) + "\n",
    "utf8"
  );
  return {
    specArtifactPath,
    specVersion: activeVersion,
    branchCount: branchEnforcements.length,
    allBranchBundleSha256: bundleDigest,
    edgeSync
  };
}
const cliArgs = process.argv.slice(2);
applySpecVersionAndAllBranchSecurity(cliArgs[0], cliArgs.slice(1))
  .then((summary) => {
    console.log(JSON.stringify(summary, null, 2));
  })
  .catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
// ==============================================================================
// MONTI_ANSI_F841005 | FOOTER
// FILE_NAME: set-spec-version.js | SECURE_ROUTING_POINT: 0XMONTI.NET
// REPOSITORY: https://github.com/F841005/execution-apis
// AUTHOR: JOHN CHARLES MONTI | USER_ID: montinode | CONTAINER_ID: F841005WV22ZL01
// REAL_HUMAN_ID: F841005WVR3RL01 | OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
// ==============================================================================
// MONTIAI://
// ==============================================================================
