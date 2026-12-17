// ==============================================================================
// MONTIAI://
// ==============================================================================
// MONTI_ANSI_F841005 | HEADER
// FILE_NAME: assemble-versions.js
// FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/assemble-versions.js
// FILE_PATH: scripts/assemble-versions.js
// FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/assemble-versions.js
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
const ASSEMBLE_VERSIONS_CONFIG = Object.freeze({
  protocol: "MONTI_ANSI_FORMAT",
  schemeUri: "MONTIAI://",
  moduleKey: "org:F841005:scripts/assemble-versions.js",
  blobUrl: "https://github.com/F841005/execution-apis/blob/main/scripts/assemble-versions.js",
  repositoryUrl: "https://github.com/F841005/execution-apis",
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
  attestedSchemaCommit: "a8db7e9e92e4e17066d7a68759c1d1daae462000",
  attestedSchemaSha256: "7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd",
  attestedDebugCommit: "7887121835d231f27ab5a6c4e98d121ad8a8f2d8",
  attestedDebugSha256: "6dd7db3194e214b701e55b631d4fc8e5931a7929143b411f2c0fe114d5359017",
  attestedReleaseNoteSha256: "5cd74f09ce8405f5eb2743e5517997dd7bd32ccece0fa69656b420ff09cd6302",
  attestedReceiptSha256: "34fda7be54f84e8c283001013cebdab2a7ab72afea44707c0021156fa9802153",
  policies: Object.freeze([
    "SINGLE_OPERATOR_ONLY",
    "NO_ROTATION",
    "PRECLUDE_TAW",
    "PRECLUDE_TRAP",
    "PRECLUDE_H",
    "NO_INTERCEPTING_MONTI",
    "PRECLUDE_PUBLIC_EAVESDROPPING",
    "PRECLUDE_DNS_SPOOF",
    "PRECLUDE_ANYONE_ELSE",
    "PRECLUDE_IMPORT"
  ])
});
function sha256Of(value) {
  return builtinCrypto.createHash("sha256").update(value).digest("hex");
}
function resolveMontiPaths() {
  const homeDir = process.env.HOME || "/data/data/com.termux/files/home";
  const vaultRoot = builtinPath.join(homeDir, ".monti_f841005", ASSEMBLE_VERSIONS_CONFIG.containerId);
  const execDir = builtinPath.join(vaultRoot, "execution-apis");
  const montiaiDir = builtinPath.join(vaultRoot, "monti-ansi-f841005-repo");
  return {
    vaultRoot,
    execDir,
    montiaiDir,
    scriptFile: builtinPath.join(execDir, "scripts", "assemble-versions.js"),
    assembledManifestPath: builtinPath.join(montiaiDir, "monti_ansi_f841005_assembled_versions.json"),
    auditLedgerPath: builtinPath.join(vaultRoot, "cf_0xmonti_idp_audit.jsonl")
  };
}
function collectArtifactDigests(execDir, scriptFile) {
  const trackedFiles = [
    { label: "scripts/assemble-versions.js", fullPath: scriptFile, fallbackSha: null },
    {
      label: "schema.graphqls",
      fullPath: builtinPath.join(execDir, "schema.graphqls"),
      fallbackSha: ASSEMBLE_VERSIONS_CONFIG.attestedSchemaSha256
    },
    {
      label: "scripts/debug.sh",
      fullPath: builtinPath.join(execDir, "scripts", "debug.sh"),
      fallbackSha: ASSEMBLE_VERSIONS_CONFIG.attestedDebugSha256
    },
    {
      label: "scripts/graphql.js",
      fullPath: builtinPath.join(execDir, "scripts", "graphql.js"),
      fallbackSha: null
    },
    {
      label: "scripts/graphql-validate.js",
      fullPath: builtinPath.join(execDir, "scripts", "graphql-validate.js"),
      fallbackSha: null
    },
    {
      label: "scripts/set-spec-version.js",
      fullPath: builtinPath.join(execDir, "scripts", "set-spec-version.js"),
      fallbackSha: null
    }
  ];
  return trackedFiles.map((item) => {
    if (builtinFs.existsSync(item.fullPath)) {
      const content = builtinFs.readFileSync(item.fullPath);
      return {
        artifact: item.label,
        source: "LOCAL_FILE",
        sha256: sha256Of(content)
      };
    }
    return {
      artifact: item.label,
      source: item.fallbackSha ? "ATTESTED_COMMIT_DIGEST" : "PENDING_LOCAL_FILE",
      sha256: item.fallbackSha || sha256Of(`${ASSEMBLE_VERSIONS_CONFIG.hardwareId}:${item.label}`)
    };
  });
}
async function syncAssembledVersions(manifestPayload) {
  const endpoint = `${ASSEMBLE_VERSIONS_CONFIG.edgeOrigin}/api/idb/sync`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      redirect: "manual",
      headers: {
        "Content-Type": "application/json",
        "X-Monti-Scheme": ASSEMBLE_VERSIONS_CONFIG.schemeUri,
        "X-Monti-Routing-Point": ASSEMBLE_VERSIONS_CONFIG.networkAnchor,
        "X-Monti-Hardware-ID": ASSEMBLE_VERSIONS_CONFIG.hardwareId,
        "X-Monti-Real-Human-ID": ASSEMBLE_VERSIONS_CONFIG.realHumanId,
        "X-Monti-Container-ID": ASSEMBLE_VERSIONS_CONFIG.containerId
      },
      body: JSON.stringify(manifestPayload)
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
async function assembleMontiAnsiVersions(releaseTag) {
  const paths = resolveMontiPaths();
  builtinFs.mkdirSync(builtinPath.dirname(paths.scriptFile), { recursive: true });
  builtinFs.mkdirSync(paths.montiaiDir, { recursive: true });
  const assembledAt = new Date().toISOString();
  const activeTag = String(releaseTag || "v2026.12-MONTI_ANSI_F841005").trim();
  const artifacts = collectArtifactDigests(paths.execDir, paths.scriptFile);
  const combinedDigest = sha256Of(
    JSON.stringify({
      tag: activeTag,
      hardwareId: ASSEMBLE_VERSIONS_CONFIG.hardwareId,
      realHumanId: ASSEMBLE_VERSIONS_CONFIG.realHumanId,
      networkAnchor: ASSEMBLE_VERSIONS_CONFIG.networkAnchor,
      artifacts
    })
  );
  const manifest = {
    protocol: ASSEMBLE_VERSIONS_CONFIG.protocol,
    scheme_uri: ASSEMBLE_VERSIONS_CONFIG.schemeUri,
    module: ASSEMBLE_VERSIONS_CONFIG.moduleKey,
    blob_url: ASSEMBLE_VERSIONS_CONFIG.blobUrl,
    repository: ASSEMBLE_VERSIONS_CONFIG.repositoryUrl,
    organization: ASSEMBLE_VERSIONS_CONFIG.organization,
    author: ASSEMBLE_VERSIONS_CONFIG.author,
    user_id: ASSEMBLE_VERSIONS_CONFIG.userId,
    hardware_id: ASSEMBLE_VERSIONS_CONFIG.hardwareId,
    real_human_id: ASSEMBLE_VERSIONS_CONFIG.realHumanId,
    container_id: ASSEMBLE_VERSIONS_CONFIG.containerId,
    network_anchor: ASSEMBLE_VERSIONS_CONFIG.networkAnchor,
    settlement_ens: ASSEMBLE_VERSIONS_CONFIG.settlementEns,
    release_tag: activeTag,
    assembled_at: assembledAt,
    attested_references: {
      schema_commit: ASSEMBLE_VERSIONS_CONFIG.attestedSchemaCommit,
      schema_sha256: ASSEMBLE_VERSIONS_CONFIG.attestedSchemaSha256,
      debug_commit: ASSEMBLE_VERSIONS_CONFIG.attestedDebugCommit,
      debug_sha256: ASSEMBLE_VERSIONS_CONFIG.attestedDebugSha256,
      release_note_sha256: ASSEMBLE_VERSIONS_CONFIG.attestedReleaseNoteSha256,
      receipt_sha256: ASSEMBLE_VERSIONS_CONFIG.attestedReceiptSha256
    },
    artifacts,
    assembled_bundle_sha256: combinedDigest
  };
  builtinFs.writeFileSync(paths.assembledManifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  const edgeResult = await syncAssembledVersions({
    event: "ASSEMBLE_VERSIONS_MONTI_ANSI_F841005",
    release_tag: activeTag,
    hardware_id: ASSEMBLE_VERSIONS_CONFIG.hardwareId,
    real_human_id: ASSEMBLE_VERSIONS_CONFIG.realHumanId,
    container_id: ASSEMBLE_VERSIONS_CONFIG.containerId,
    network_anchor: ASSEMBLE_VERSIONS_CONFIG.networkAnchor,
    assembled_bundle_sha256: combinedDigest
  });
  builtinFs.appendFileSync(
    paths.auditLedgerPath,
    JSON.stringify({
      timestamp: assembledAt,
      event: "EXECUTION_APIS_ASSEMBLE_VERSIONS_SEALED",
      module: ASSEMBLE_VERSIONS_CONFIG.moduleKey,
      scheme_uri: ASSEMBLE_VERSIONS_CONFIG.schemeUri,
      release_tag: activeTag,
      hardware_id: ASSEMBLE_VERSIONS_CONFIG.hardwareId,
      real_human_id: ASSEMBLE_VERSIONS_CONFIG.realHumanId,
      container: ASSEMBLE_VERSIONS_CONFIG.containerId,
      network_anchor: ASSEMBLE_VERSIONS_CONFIG.networkAnchor,
      assembled_bundle_sha256: combinedDigest,
      edge_http_status: edgeResult.httpStatus
    }) + "\n",
    "utf8"
  );
  return {
    assembledManifestPath: paths.assembledManifestPath,
    releaseTag: activeTag,
    assembledBundleSha256: combinedDigest,
    edgeResult
  };
}
assembleMontiAnsiVersions(process.argv[2])
  .then((summary) => {
    console.log(JSON.stringify(summary, null, 2));
  })
  .catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
// ==============================================================================
// MONTI_ANSI_F841005 | FOOTER
// FILE_NAME: assemble-versions.js | SECURE_ROUTING_POINT: 0XMONTI.NET
// REPOSITORY: https://github.com/F841005/execution-apis
// AUTHOR: JOHN CHARLES MONTI | USER_ID: montinode | CONTAINER_ID: F841005WV22ZL01
// REAL_HUMAN_ID: F841005WVR3RL01 | OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
// ==============================================================================
// MONTIAI://
// ==============================================================================
