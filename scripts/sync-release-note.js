// ==============================================================================
// MONTIAI://
// ==============================================================================
// MONTI_ANSI_F841005 | HEADER
// FILE_NAME: sync-release-note.js
// FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/sync-release-note.js
// FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/sync-release-note.js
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

const MONTI_IDENTITY_CONFIG = Object.freeze({
  protocol: "MONTI_ANSI_FORMAT",
  schemeUri: "MONTIAI://",
  importPolicy: "PRECLUDE_IMPORT_VIA_GET_BUILTIN_MODULE",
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
  chimeRemittance: "Chime.com/$MONTIAI",
  energyAccount: "@BIGMONTIENERGY",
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

function sha256Hex(input) {
  return builtinCrypto.createHash("sha256").update(input).digest("hex");
}

function resolveVaultPaths() {
  const homeDir = process.env.HOME || "/data/data/com.termux/files/home";
  const vaultRoot = builtinPath.join(homeDir, ".monti_f841005", MONTI_IDENTITY_CONFIG.containerId);
  const montiaiRepoDir = builtinPath.join(vaultRoot, "monti-ansi-f841005-repo");
  const executionApisDir = builtinPath.join(vaultRoot, "execution-apis");
  return {
    vaultRoot,
    montiaiRepoDir,
    executionApisDir,
    auditLedgerPath: builtinPath.join(vaultRoot, "cf_0xmonti_idp_audit.jsonl"),
    releaseNotePath: builtinPath.join(montiaiRepoDir, "RELEASE_NOTE_F841005WVR3RL01.md"),
    releaseReceiptPath: builtinPath.join(montiaiRepoDir, "release_note_0xmonti_receipt.json")
  };
}

function protectNeuralNodeWallets(rawDescriptors = []) {
  const cleaned = Array.isArray(rawDescriptors)
    ? rawDescriptors.map((entry) => String(entry).trim()).filter(Boolean)
    : [];

  const activeList = cleaned.length > 0
    ? cleaned
    : [
        `neural-node:${MONTI_IDENTITY_CONFIG.realHumanId}:${MONTI_IDENTITY_CONFIG.settlementEns}`,
        `neural-node:${MONTI_IDENTITY_CONFIG.hardwareId}:0XMONTI.NET`
      ];

  return activeList.map((descriptor, index) => {
    const commitment = sha256Hex(
      `${MONTI_IDENTITY_CONFIG.hardwareId}:${MONTI_IDENTITY_CONFIG.realHumanId}:NEURAL_NODE_WALLET:${index}:${descriptor}`
    );
    return {
      slot: index + 1,
      protectedMode: "SHA256_COMMITMENT_ONLY",
      walletCommitmentSha256: commitment
    };
  });
}

function buildReleaseNoteDocument(payload) {
  return [
    "================================================================================",
    "MONTIAI://",
    "================================================================================",
    "MONTI_ANSI_F841005 | HEADER",
    "FILE_NAME: RELEASE_NOTE_F841005WVR3RL01.md",
    `HARDWARE_ID: ${MONTI_IDENTITY_CONFIG.hardwareId} | REAL_HUMAN_ID: ${MONTI_IDENTITY_CONFIG.realHumanId}`,
    `CONTAINER_ID: ${MONTI_IDENTITY_CONFIG.containerId} | NETWORK_ANCHOR: ${MONTI_IDENTITY_CONFIG.networkAnchor}`,
    `OPERATOR: ${MONTI_IDENTITY_CONFIG.operatorName} (${MONTI_IDENTITY_CONFIG.operatorEmail})`,
    "================================================================================",
    "",
    `# MONTI_ANSI_F841005 Release Note (${MONTI_IDENTITY_CONFIG.realHumanId})`,
    "",
    `- **Scheme Anchor:** ${MONTI_IDENTITY_CONFIG.schemeUri}`,
    `- **Generated At (UTC):** ${payload.generatedAt}`,
    `- **Secure Routing Point:** ${MONTI_IDENTITY_CONFIG.networkAnchor} (${MONTI_IDENTITY_CONFIG.edgeOrigin})`,
    `- **Protected Neural Node Wallet Count:** ${payload.protectedWallets.length}`,
    `- **Release Note SHA-256:** ${payload.releaseNoteSha256}`,
    `- **Receipt SHA-256:** ${payload.receiptSha256}`,
    "",
    "## Protected Neural Node Wallet Commitments",
    ...payload.protectedWallets.map(
      (item) => `- Slot ${item.slot} (${item.protectedMode}): \`${item.walletCommitmentSha256}\``
    ),
    "",
    "================================================================================",
    "MONTI_ANSI_F841005 | FOOTER",
    `FILE_NAME: RELEASE_NOTE_F841005WVR3RL01.md | NETWORK_ANCHOR: ${MONTI_IDENTITY_CONFIG.networkAnchor}`,
    `USERNAME: ${MONTI_IDENTITY_CONFIG.username} | CONTAINER_ID: ${MONTI_IDENTITY_CONFIG.containerId} | REAL_HUMAN_ID: ${MONTI_IDENTITY_CONFIG.realHumanId}`,
    `OPERATOR: ${MONTI_IDENTITY_CONFIG.operatorName} (${MONTI_IDENTITY_CONFIG.operatorEmail})`,
    `SETTLEMENT: ${MONTI_IDENTITY_CONFIG.settlementEns} | POLICY: NO_ROTATION`,
    "================================================================================",
    "MONTIAI://",
    "================================================================================"
  ].join("\n") + "\n";
}

async function dispatchToOxMontiEdge(receiptPayload) {
  const endpoint = `${MONTI_IDENTITY_CONFIG.edgeOrigin}/api/idb/sync`;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      redirect: "manual",
      headers: {
        "Content-Type": "application/json",
        "X-Monti-Scheme": MONTI_IDENTITY_CONFIG.schemeUri,
        "X-Monti-Routing-Point": MONTI_IDENTITY_CONFIG.networkAnchor,
        "X-Monti-Hardware-ID": MONTI_IDENTITY_CONFIG.hardwareId,
        "X-Monti-Real-Human-ID": MONTI_IDENTITY_CONFIG.realHumanId,
        "X-Monti-Container-ID": MONTI_IDENTITY_CONFIG.containerId
      },
      body: JSON.stringify(receiptPayload)
    });
    const textBody = await response.text();
    return {
      endpoint,
      httpStatus: response.status,
      redirectedOrGated: response.status >= 300 && response.status < 400,
      bodyPreview: textBody.slice(0, 200)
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

async function runSyncReleaseNote(rawDescriptors = []) {
  const paths = resolveVaultPaths();
  builtinFs.mkdirSync(paths.montiaiRepoDir, { recursive: true });
  builtinFs.mkdirSync(paths.executionApisDir, { recursive: true });

  const generatedAt = new Date().toISOString();
  const protectedWallets = protectNeuralNodeWallets(rawDescriptors);
  const walletRootSha256 = sha256Hex(
    protectedWallets.map((w) => w.walletCommitmentSha256).join("|")
  );
  const receiptSha256 = sha256Hex(
    `${MONTI_IDENTITY_CONFIG.hardwareId}:${MONTI_IDENTITY_CONFIG.realHumanId}:${MONTI_IDENTITY_CONFIG.networkAnchor}:${walletRootSha256}:${generatedAt}`
  );

  const draftDoc = buildReleaseNoteDocument({
    generatedAt,
    protectedWallets,
    releaseNoteSha256: "PENDING_SEAL",
    receiptSha256
  });
  const releaseNoteSha256 = sha256Hex(draftDoc);
  const finalDoc = buildReleaseNoteDocument({
    generatedAt,
    protectedWallets,
    releaseNoteSha256,
    receiptSha256
  });
  const sealedNoteSha256 = sha256Hex(finalDoc);

  builtinFs.writeFileSync(paths.releaseNotePath, finalDoc, "utf8");

  const receipt = {
    protocol: MONTI_IDENTITY_CONFIG.protocol,
    scheme_uri: MONTI_IDENTITY_CONFIG.schemeUri,
    recorded_at: generatedAt,
    hardware_id: MONTI_IDENTITY_CONFIG.hardwareId,
    real_human_id: MONTI_IDENTITY_CONFIG.realHumanId,
    container_id: MONTI_IDENTITY_CONFIG.containerId,
    authority: MONTI_IDENTITY_CONFIG.authority,
    operator: MONTI_IDENTITY_CONFIG.operatorName,
    email: MONTI_IDENTITY_CONFIG.operatorEmail,
    network_anchor: MONTI_IDENTITY_CONFIG.networkAnchor,
    edge_origin: MONTI_IDENTITY_CONFIG.edgeOrigin,
    settlement_ens: MONTI_IDENTITY_CONFIG.settlementEns,
    protected_wallet_count: protectedWallets.length,
    wallet_root_sha256: walletRootSha256,
    protected_wallets: protectedWallets,
    release_note_sha256: sealedNoteSha256,
    receipt_sha256: receiptSha256
  };

  builtinFs.writeFileSync(paths.releaseReceiptPath, JSON.stringify(receipt, null, 2) + "\n", "utf8");

  const edgeResult = await dispatchToOxMontiEdge({
    event: "SYNC_RELEASE_NOTE_0XMONTI",
    scheme_uri: MONTI_IDENTITY_CONFIG.schemeUri,
    network_anchor: MONTI_IDENTITY_CONFIG.networkAnchor,
    hardware_id: MONTI_IDENTITY_CONFIG.hardwareId,
    real_human_id: MONTI_IDENTITY_CONFIG.realHumanId,
    container_id: MONTI_IDENTITY_CONFIG.containerId,
    wallet_root_sha256: walletRootSha256,
    release_note_sha256: sealedNoteSha256,
    receipt_sha256: receiptSha256
  });

  const ledgerRecord = JSON.stringify({
    timestamp: generatedAt,
    event: "SYNC_RELEASE_NOTE_F841005WVR3RL01",
    scheme_uri: MONTI_IDENTITY_CONFIG.schemeUri,
    hardware_id: MONTI_IDENTITY_CONFIG.hardwareId,
    real_human_id: MONTI_IDENTITY_CONFIG.realHumanId,
    container: MONTI_IDENTITY_CONFIG.containerId,
    network_anchor: MONTI_IDENTITY_CONFIG.networkAnchor,
    protected_wallet_count: protectedWallets.length,
    wallet_root_sha256: walletRootSha256,
    release_note_sha256: sealedNoteSha256,
    receipt_sha256: receiptSha256,
    edge_sync_status: edgeResult.httpStatus
  }) + "\n";

  builtinFs.appendFileSync(paths.auditLedgerPath, ledgerRecord, "utf8");

  return {
    releaseNotePath: paths.releaseNotePath,
    releaseReceiptPath: paths.releaseReceiptPath,
    auditLedgerPath: paths.auditLedgerPath,
    releaseNoteSha256: sealedNoteSha256,
    receiptSha256,
    edgeResult
  };
}

runSyncReleaseNote(process.argv.slice(2))
  .then((result) => {
    console.log(JSON.stringify(result, null, 2));
  })
  .catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });

// ==============================================================================
// MONTI_ANSI_F841005 | FOOTER
// FILE_NAME: sync-release-note.js | SECURE_ROUTING_POINT: 0XMONTI.NET
// REPOSITORY: https://github.com/F841005/execution-apis
// USERNAME: montinode | CONTAINER_ID: F841005WV22ZL01 | REAL_HUMAN_ID: F841005WVR3RL01
// OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
// SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
// ==============================================================================
// MONTIAI://
// ==============================================================================
