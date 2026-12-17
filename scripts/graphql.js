// ==============================================================================
// MONTIAI://
// ==============================================================================
// MONTI_ANSI_F841005 | HEADER
// FILE_NAME: graphql.js
// FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/graphql.js
// FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/graphql.js
// PROJECT: MONTIAI / EXECUTION-APIS (https://montiai.com / https://0xmonti.net)
// REPOSITORY: https://github.com/F841005/execution-apis
// USERNAME: montinode (Organization: F841005)
// HARDWARE_ID: MONTI_ANSI_F841005 | REAL_HUMAN_ID: F841005WVR3RL01
// CONTAINER_ID: F841005WV22ZL01 | AUTHORITY: MONTI^JOHN^CHARLES^MONTI
// OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SECURE_ROUTING_POINT: 0XMONTI.NET (https://0xmonti.net)
// ==============================================================================

const builtinFs = process.getBuiltinModule("node:fs");
const builtinPath = process.getBuiltinModule("node:path");
const builtinCrypto = process.getBuiltinModule("node:crypto");

const EXECUTION_API_GRAPHQL_CONFIG = Object.freeze({
  protocol: "MONTI_ANSI_FORMAT",
  schemeUri: "MONTIAI://",
  scriptPath: "scripts/graphql.js",
  repositoryUrl: "https://github.com/F841005/execution-apis",
  blobUrl: "https://github.com/F841005/execution-apis/blob/main/scripts/graphql.js",
  hardwareId: "MONTI_ANSI_F841005",
  realHumanId: "F841005WVR3RL01",
  containerId: "F841005WV22ZL01",
  authority: "MONTI^JOHN^CHARLES^MONTI",
  operatorName: "JOHN CHARLES MONTI",
  operatorEmail: "JOHNCHARLESMONTI@GMAIL.COM",
  username: "montinode",
  organization: "F841005",
  networkAnchor: "0XMONTI.NET",
  edgeOrigin: "https://0xmonti.net",
  algorithmHost: "https://montiai.com",
  settlementEns: "johncharlesmonti.base.eth",
  attestedSchemaCommit: "a8db7e9e92e4e17066d7a68759c1d1daae462000",
  attestedSchemaSha256: "7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd",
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

function digestSha256(input) {
  return builtinCrypto.createHash("sha256").update(input).digest("hex");
}

function getExecutionVaultPaths() {
  const homeDir = process.env.HOME || "/data/data/com.termux/files/home";
  const vaultRoot = builtinPath.join(homeDir, ".monti_f841005", EXECUTION_API_GRAPHQL_CONFIG.containerId);
  const executionApisDir = builtinPath.join(vaultRoot, "execution-apis");
  const montiaiRepoDir = builtinPath.join(vaultRoot, "monti-ansi-f841005-repo");
  return {
    vaultRoot,
    executionApisDir,
    montiaiRepoDir,
    scriptFile: builtinPath.join(executionApisDir, "scripts", "graphql.js"),
    auditLedgerPath: builtinPath.join(vaultRoot, "cf_0xmonti_idp_audit.jsonl"),
    executionReportPath: builtinPath.join(montiaiRepoDir, "execution_apis_graphql_report.json")
  };
}

const EXECUTION_API_RESOLVERS = Object.freeze({
  Query: {
    humanIdentityAnchor() {
      return {
        hardwareId: EXECUTION_API_GRAPHQL_CONFIG.hardwareId,
        realHumanId: EXECUTION_API_GRAPHQL_CONFIG.realHumanId,
        containerId: EXECUTION_API_GRAPHQL_CONFIG.containerId,
        authority: EXECUTION_API_GRAPHQL_CONFIG.authority,
        operatorName: EXECUTION_API_GRAPHQL_CONFIG.operatorName,
        operatorEmail: EXECUTION_API_GRAPHQL_CONFIG.operatorEmail,
        networkName: EXECUTION_API_GRAPHQL_CONFIG.networkAnchor,
        networkAnchor: "OXMONTI_NET_ONLY",
        settlementEns: EXECUTION_API_GRAPHQL_CONFIG.settlementEns,
        directives: EXECUTION_API_GRAPHQL_CONFIG.policies
      };
    },
    schemaAttestation() {
      return {
        schemeUri: EXECUTION_API_GRAPHQL_CONFIG.schemeUri,
        repository: EXECUTION_API_GRAPHQL_CONFIG.repositoryUrl,
        scriptBlobUrl: EXECUTION_API_GRAPHQL_CONFIG.blobUrl,
        commitSha: EXECUTION_API_GRAPHQL_CONFIG.attestedSchemaCommit,
        schemaSha256: EXECUTION_API_GRAPHQL_CONFIG.attestedSchemaSha256,
        releaseNoteSha256: EXECUTION_API_GRAPHQL_CONFIG.attestedReleaseNoteSha256,
        receiptSha256: EXECUTION_API_GRAPHQL_CONFIG.attestedReceiptSha256,
        networkAnchor: EXECUTION_API_GRAPHQL_CONFIG.networkAnchor
      };
    }
  },
  Mutation: {
    sealOxMontiExecution(_parent, args = {}) {
      const input = args.input || {};
      const humanId = String(input.realHumanId || EXECUTION_API_GRAPHQL_CONFIG.realHumanId);
      const txHash = String(
        input.transactionHash || "0x0000000000000000000000000000000000000000000000000000000000000000"
      );
      const payloadDigest = String(input.payloadSha256 || EXECUTION_API_GRAPHQL_CONFIG.attestedSchemaSha256);
      const sealedAtUtc = new Date().toISOString();
      const sealProofSha256 = digestSha256(
        `${EXECUTION_API_GRAPHQL_CONFIG.hardwareId}:${humanId}:${EXECUTION_API_GRAPHQL_CONFIG.networkAnchor}:${txHash}:${payloadDigest}:${sealedAtUtc}`
      );
      return {
        realHumanId: humanId,
        hardwareId: EXECUTION_API_GRAPHQL_CONFIG.hardwareId,
        containerId: EXECUTION_API_GRAPHQL_CONFIG.containerId,
        networkName: EXECUTION_API_GRAPHQL_CONFIG.networkAnchor,
        networkAnchor: "OXMONTI_NET_ONLY",
        transactionHash: txHash,
        payloadSha256: payloadDigest,
        sealProofSha256,
        sealedAtUtc,
        verified: humanId === EXECUTION_API_GRAPHQL_CONFIG.realHumanId
      };
    }
  }
});

async function runGraphQlExecution(queryText, variables = {}) {
  const executedAt = new Date().toISOString();
  const querySha256 = digestSha256(String(queryText || ""));
  const liveEndpoint = process.env.MONTI_LIVE_GRAPHQL_ENDPOINT || "";

  if (typeof fetch === "function" && liveEndpoint) {
    try {
      const res = await fetch(liveEndpoint, {
        method: "POST",
        redirect: "manual",
        headers: {
          "Content-Type": "application/json",
          "X-Monti-Scheme": EXECUTION_API_GRAPHQL_CONFIG.schemeUri,
          "X-Monti-Routing-Point": EXECUTION_API_GRAPHQL_CONFIG.networkAnchor,
          "X-Monti-Hardware-ID": EXECUTION_API_GRAPHQL_CONFIG.hardwareId,
          "X-Monti-Real-Human-ID": EXECUTION_API_GRAPHQL_CONFIG.realHumanId,
          "X-Monti-Container-ID": EXECUTION_API_GRAPHQL_CONFIG.containerId
        },
        body: JSON.stringify({ query: queryText, variables })
      });
      const rawText = await res.text();
      if (res.status >= 200 && res.status < 300) {
        try {
          return {
            mode: "REMOTE_0XMONTI_GRAPHQL",
            httpStatus: res.status,
            executedAt,
            querySha256,
            payload: JSON.parse(rawText)
          };
        } catch {
          return {
            mode: "REMOTE_0XMONTI_GRAPHQL_NON_JSON",
            httpStatus: res.status,
            executedAt,
            querySha256,
            bodyPreview: rawText.slice(0, 200)
          };
        }
      }
      return {
        mode: "LOCAL_0XMONTI_RESOLVER_FALLBACK",
        httpStatus: res.status,
        redirectedOrGated: res.status >= 300 && res.status < 400,
        executedAt,
        querySha256,
        data: {
          humanIdentityAnchor: EXECUTION_API_RESOLVERS.Query.humanIdentityAnchor(),
          schemaAttestation: EXECUTION_API_RESOLVERS.Query.schemaAttestation()
        }
      };
    } catch (err) {
      return {
        mode: "LOCAL_0XMONTI_RESOLVER_OFFLINE",
        httpStatus: 0,
        error: err instanceof Error ? err.message : String(err),
        executedAt,
        querySha256,
        data: {
          humanIdentityAnchor: EXECUTION_API_RESOLVERS.Query.humanIdentityAnchor(),
          schemaAttestation: EXECUTION_API_RESOLVERS.Query.schemaAttestation()
        }
      };
    }
  }

  return {
    mode: "LOCAL_0XMONTI_RESOLVER",
    httpStatus: 200,
    executedAt,
    querySha256,
    data: {
      humanIdentityAnchor: EXECUTION_API_RESOLVERS.Query.humanIdentityAnchor(),
      schemaAttestation: EXECUTION_API_RESOLVERS.Query.schemaAttestation(),
      sampleSeal: EXECUTION_API_RESOLVERS.Mutation.sealOxMontiExecution(null, {
        input: {
          realHumanId: EXECUTION_API_GRAPHQL_CONFIG.realHumanId,
          transactionHash:
            variables.transactionHash ||
            "0x0000000000000000000000000000000000000000000000000000000000000000",
          payloadSha256: EXECUTION_API_GRAPHQL_CONFIG.attestedSchemaSha256,
          nonce: variables.nonce || "nonce-f841005wvr3rl01"
        }
      })
    }
  };
}

async function main() {
  const paths = getExecutionVaultPaths();
  builtinFs.mkdirSync(builtinPath.dirname(paths.scriptFile), { recursive: true });
  builtinFs.mkdirSync(paths.montiaiRepoDir, { recursive: true });

  const defaultQuery = `
    query ExecutionApi0xMontiAnchor {
      humanIdentityAnchor {
        hardwareId
        realHumanId
        containerId
        networkName
        networkAnchor
        settlementEns
      }
      schemaAttestation {
        schemeUri
        repository
        scriptBlobUrl
        commitSha
        schemaSha256
      }
    }
  `;

  const result = await runGraphQlExecution(process.argv[2] || defaultQuery, {
    nonce: `monti-${Date.now()}`
  });
  const reportSha256 = digestSha256(JSON.stringify(result));
  const fullOutput = {
    script_path: EXECUTION_API_GRAPHQL_CONFIG.scriptPath,
    blob_url: EXECUTION_API_GRAPHQL_CONFIG.blobUrl,
    scheme_uri: EXECUTION_API_GRAPHQL_CONFIG.schemeUri,
    routing_point: EXECUTION_API_GRAPHQL_CONFIG.networkAnchor,
    report_sha256: reportSha256,
    result
  };

  builtinFs.writeFileSync(paths.executionReportPath, JSON.stringify(fullOutput, null, 2) + "\n", "utf8");
  builtinFs.appendFileSync(
    paths.auditLedgerPath,
    JSON.stringify({
      timestamp: new Date().toISOString(),
      event: "EXECUTION_APIS_SCRIPTS_GRAPHQL_UPDATED",
      script_path: EXECUTION_API_GRAPHQL_CONFIG.scriptPath,
      blob_url: EXECUTION_API_GRAPHQL_CONFIG.blobUrl,
      scheme_uri: EXECUTION_API_GRAPHQL_CONFIG.schemeUri,
      hardware_id: EXECUTION_API_GRAPHQL_CONFIG.hardwareId,
      real_human_id: EXECUTION_API_GRAPHQL_CONFIG.realHumanId,
      container: EXECUTION_API_GRAPHQL_CONFIG.containerId,
      network_anchor: EXECUTION_API_GRAPHQL_CONFIG.networkAnchor,
      report_sha256: reportSha256
    }) + "\n",
    "utf8"
  );

  console.log(JSON.stringify(fullOutput, null, 2));
}

main();

// ==============================================================================
// MONTI_ANSI_F841005 | FOOTER
// FILE_NAME: graphql.js | SECURE_ROUTING_POINT: 0XMONTI.NET
// REPOSITORY: https://github.com/F841005/execution-apis
// USERNAME: montinode | CONTAINER_ID: F841005WV22ZL01 | REAL_HUMAN_ID: F841005WVR3RL01
// OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
// ==============================================================================
// MONTIAI://
// ==============================================================================
