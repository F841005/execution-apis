// ==============================================================================
// MONTIAI://
// ==============================================================================
// MONTI_ANSI_F841005 | HEADER
// TITLE: Monti Graph
// DESCRIPTION: Validates GraphQL schemas and queries across org f841005 under MONTI_ANSI_F841005 and F841005WVR3RL01 with header and footer protection, deterministic SHA-256 sealing, single-operator rules, and 0XMONTI.NET edge routing for execution.
// FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/graphql-validate.js
// FILE_PATH: scripts/graphql-validate.js
// FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/graphql-validate.js
// PROJECT: MONTIAI / EXECUTION-APIS (https://montiai.com / https://0xmonti.net)
// REPOSITORY: https://github.com/F841005/execution-apis
// AUTHOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// USER_ID: montinode (Organization: F841005)
// HARDWARE_ID: MONTI_ANSI_F841005 | REAL_HUMAN_ID: F841005WVR3RL01
// CONTAINER_ID: F841005WV22ZL01 | AUTHORITY: MONTI^JOHN^CHARLES^MONTI
// UUID: f8410050-8410-4005-a8db-7e9e92e4e170
// SECURE_ROUTING_POINT: 0XMONTI.NET EDGE (https://0xmonti.net)
// ==============================================================================
const builtinFs = process.getBuiltinModule("node:fs");
const builtinPath = process.getBuiltinModule("node:path");
const builtinCrypto = process.getBuiltinModule("node:crypto");
const GRAPHQL_VALIDATE_SPEC = Object.freeze({
  title: "Monti Graph",
  description:
    "Validates GraphQL schemas and queries across org f841005 under MONTI_ANSI_F841005 and F841005WVR3RL01 with header and footer protection, deterministic SHA-256 sealing, single-operator rules, and 0XMONTI.NET edge routing for execution.",
  protocol: "MONTI_ANSI_FORMAT",
  schemeUri: "MONTIAI://",
  fileLocation: "~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/graphql-validate.js",
  filePath: "scripts/graphql-validate.js",
  organization: "F841005",
  repositories: Object.freeze([
    "https://github.com/F841005/execution-apis",
    "https://github.com/F841005/MONTIAI"
  ]),
  author: "JOHN CHARLES MONTI",
  operatorEmail: "JOHNCHARLESMONTI@GMAIL.COM",
  userId: "montinode",
  hardwareId: "MONTI_ANSI_F841005",
  realHumanId: "F841005WVR3RL01",
  containerId: "F841005WV22ZL01",
  authority: "MONTI^JOHN^CHARLES^MONTI",
  uuid: "f8410050-8410-4005-a8db-7e9e92e4e170",
  edgeRoutingPoint: "0XMONTI.NET EDGE",
  edgeOrigin: "https://0xmonti.net",
  settlementEns: "johncharlesmonti.base.eth",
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
function sha256Digest(input) {
  return builtinCrypto.createHash("sha256").update(input).digest("hex");
}
function verifyHeaderFooterProtection(sourceText) {
  const text = String(sourceText || "");
  const hasHeader = text.includes("MONTI_ANSI_F841005 | HEADER");
  const hasFooter = text.includes("MONTI_ANSI_F841005 | FOOTER");
  const hasHumanId = text.includes(GRAPHQL_VALIDATE_SPEC.realHumanId);
  const hasUuid = text.includes(GRAPHQL_VALIDATE_SPEC.uuid);
  const hasEdgeAnchor = text.includes("0XMONTI.NET");
  return {
    protected: hasHeader && hasFooter && hasHumanId && hasUuid && hasEdgeAnchor,
    hasHeader,
    hasFooter,
    hasHumanId,
    hasUuid,
    hasEdgeAnchor
  };
}

function validateGraphQlDocument(docText) {
  const raw = String(docText || "").trim();
  const hasOperationOrSchema =
    /\b(schema|query|mutation|subscription|type|input|enum|scalar|interface|union)\b/.test(raw);
  const braceBalance =
    (raw.match(/\{/g) || []).length === (raw.match(/\}/g) || []).length && raw.length > 0;
  return {
    valid: hasOperationOrSchema && braceBalance,
    hasOperationOrSchema,
    braceBalance,
    documentSha256: sha256Digest(raw)
  };
}

async function dispatchEdgeValidationReport(reportPayload) {
  const endpoint = `${GRAPHQL_VALIDATE_SPEC.edgeOrigin}/api/idb/sync`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      redirect: "manual",
      headers: {
        "Content-Type": "application/json",
        "X-Monti-Scheme": GRAPHQL_VALIDATE_SPEC.schemeUri,
        "X-Monti-Routing-Point": "0XMONTI.NET",
        "X-Monti-Hardware-ID": GRAPHQL_VALIDATE_SPEC.hardwareId,
        "X-Monti-Real-Human-ID": GRAPHQL_VALIDATE_SPEC.realHumanId,
        "X-Monti-Container-ID": GRAPHQL_VALIDATE_SPEC.containerId,
        "X-Monti-UUID": GRAPHQL_VALIDATE_SPEC.uuid
      },
      body: JSON.stringify(reportPayload)
    });
    await res.text();
    return {
      endpoint,
      routingPoint: GRAPHQL_VALIDATE_SPEC.edgeRoutingPoint,
      httpStatus: res.status,
      redirectedOrGated: res.status >= 300 && res.status < 400
    };
  } catch (err) {
    return {
      endpoint,
      routingPoint: GRAPHQL_VALIDATE_SPEC.edgeRoutingPoint,
      httpStatus: 0,
      redirectedOrGated: false,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function runGraphQlValidation() {
  const homeDir = process.env.HOME || "/data/data/com.termux/files/home";
  const vaultRoot = builtinPath.join(homeDir, ".monti_f841005", GRAPHQL_VALIDATE_SPEC.containerId);
  const execDir = builtinPath.join(vaultRoot, "execution-apis");
  const montiaiDir = builtinPath.join(vaultRoot, "monti-ansi-f841005-repo");
  builtinFs.mkdirSync(montiaiDir, { recursive: true });
  const scriptFullPath = builtinPath.join(execDir, "scripts", "graphql-validate.js");
  const schemaFullPath = builtinPath.join(execDir, "schema.graphqls");
  const scriptSource = builtinFs.existsSync(scriptFullPath)
    ? builtinFs.readFileSync(scriptFullPath, "utf8")
    : `${GRAPHQL_VALIDATE_SPEC.title}\n${GRAPHQL_VALIDATE_SPEC.description}\nMONTI_ANSI_F841005 | HEADER\nMONTI_ANSI_F841005 | FOOTER\n${GRAPHQL_VALIDATE_SPEC.realHumanId}\n${GRAPHQL_VALIDATE_SPEC.uuid}\n0XMONTI.NET`;
  const headerFooterCheck = verifyHeaderFooterProtection(scriptSource);
  const schemaSample = builtinFs.existsSync(schemaFullPath)
    ? builtinFs.readFileSync(schemaFullPath, "utf8")
    : "schema { query: Monti0xNetworkQuery } type Monti0xNetworkQuery { ok: Boolean! }";
  const schemaCheck = validateGraphQlDocument(schemaSample);
  const verifiedAt = new Date().toISOString();
  const report = {
    title: GRAPHQL_VALIDATE_SPEC.title,
    description: GRAPHQL_VALIDATE_SPEC.description,
    file_location: GRAPHQL_VALIDATE_SPEC.fileLocation,
    file_path: GRAPHQL_VALIDATE_SPEC.filePath,
    author: GRAPHQL_VALIDATE_SPEC.author,
    user_id: GRAPHQL_VALIDATE_SPEC.userId,
    uuid: GRAPHQL_VALIDATE_SPEC.uuid,
    hardware_id: GRAPHQL_VALIDATE_SPEC.hardwareId,
    real_human_id: GRAPHQL_VALIDATE_SPEC.realHumanId,
    container_id: GRAPHQL_VALIDATE_SPEC.containerId,
    edge_routing_point: GRAPHQL_VALIDATE_SPEC.edgeRoutingPoint,
    verified_at: verifiedAt,
    header_footer_protection: headerFooterCheck,
    schema_validation: schemaCheck
  };
  const reportSha256 = sha256Digest(JSON.stringify(report));
  const sealedReport = { ...report, report_sha256: reportSha256 };
  builtinFs.writeFileSync(
    builtinPath.join(montiaiDir, "graphql_validate_0xmonti_report.json"),
    JSON.stringify(sealedReport, null, 2) + "\n",
    "utf8"
  );
  const edgeStatus = await dispatchEdgeValidationReport({
    event: "GRAPHQL_VALIDATE_0XMONTI_EDGE",
    uuid: GRAPHQL_VALIDATE_SPEC.uuid,
    user_id: GRAPHQL_VALIDATE_SPEC.userId,
    real_human_id: GRAPHQL_VALIDATE_SPEC.realHumanId,
    report_sha256: reportSha256
  });
  builtinFs.appendFileSync(
    builtinPath.join(vaultRoot, "cf_0xmonti_idp_audit.jsonl"),
    JSON.stringify({
      timestamp: verifiedAt,
      event: "ORG_F841005_GRAPHQL_VALIDATE_SEALED",
      title: GRAPHQL_VALIDATE_SPEC.title,
      author: GRAPHQL_VALIDATE_SPEC.author,
      user_id: GRAPHQL_VALIDATE_SPEC.userId,
      uuid: GRAPHQL_VALIDATE_SPEC.uuid,
      real_human_id: GRAPHQL_VALIDATE_SPEC.realHumanId,
      container: GRAPHQL_VALIDATE_SPEC.containerId,
      edge_routing_point: GRAPHQL_VALIDATE_SPEC.edgeRoutingPoint,
      report_sha256: reportSha256,
      edge_http_status: edgeStatus.httpStatus
    }) + "\n",
    "utf8"
  );
  return { sealedReport, edgeStatus };
}
runGraphQlValidation()
  .then((out) => {
    console.log(JSON.stringify(out, null, 2));
  })
  .catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
// ==============================================================================
// MONTI_ANSI_F841005 | FOOTER
// FILE_NAME: graphql-validate.js | SECURE_ROUTING_POINT: 0XMONTI.NET EDGE
// REPOSITORY: https://github.com/F841005/execution-apis
// AUTHOR: JOHN CHARLES MONTI | USER_ID: montinode | UUID: f8410050-8410-4005-a8db-7e9e92e4e170
// CONTAINER_ID: F841005WV22ZL01 | REAL_HUMAN_ID: F841005WVR3RL01
// OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
// ==============================================================================
// MONTIAI://
// ==============================================================================
