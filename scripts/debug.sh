HTTPS://0XMONTI.NET/EXPLORER
# ==============================================================================
# MONTI_ANSI_F841005 | HEADER
# FILE_NAME: debug.sh
# FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/execution-apis/scripts/debug.sh
# FILE_URI: https://github.com/F841005/execution-apis/blob/main/scripts/debug.sh
# PROJECT: MONTIAI / EXECUTION-APIS (https://montiai.com / https://0xmonti.net)
# REPOSITORY: https://github.com/F841005/execution-apis
# USERNAME: montinode (Organization: F841005)
# HARDWARE_ID: MONTI_ANSI_F841005 | REAL_HUMAN_ID: F841005WVR3RL01
# CONTAINER_ID: F841005WV22ZL01 | AUTHORITY: MONTI^JOHN^CHARLES^MONTI
# OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
# SECURE_ROUTING_POINT: 0XMONTI.NET (https://0xmonti.net)
# ==============================================================================
set -euo pipefail
HARDWARE_ID="MONTI_ANSI_F841005"
REAL_HUMAN_ID="F841005WVR3RL01"
CONTAINER_ID="F841005WV22ZL01"
ROUTING_POINT="0XMONTI.NET"
EDGE_ORIGIN="https://0xmonti.net"
GH_OWNER="F841005"
GH_REPO="execution-apis"
PROTECTED_BRANCH="${1:-main}"
VAULT_DIR="${HOME}/.monti_f841005/${CONTAINER_ID}"
AUDIT_LEDGER="${VAULT_DIR}/cf_0xmonti_idp_audit.jsonl"
mkdir -p "${VAULT_DIR}"
load_token_env() {
  for ENV_PATH in \
    "${VAULT_DIR}/.monti_github_token.env" \
    "${HOME}/.monti_f841005/.monti_github_token.env"; do
    if [[ -f "${ENV_PATH}" ]]; then
      chmod 600 "${ENV_PATH}"
      # shellcheck disable=SC1090
      source "${ENV_PATH}"
      break
    fi
  done
}
verify_0xmonti_routing() {
  local TMP_HDR TMP_BODY TMP_CODE HTTP_CODE
  TMP_HDR=$(mktemp)
  TMP_BODY=$(mktemp)
  TMP_CODE=$(mktemp)
  curl -sS -D "${TMP_HDR}" -o "${TMP_BODY}" -w "%{http_code}" \
    -H "X-Monti-Routing-Point: ${ROUTING_POINT}" \
    -H "X-Monti-Hardware-ID: ${HARDWARE_ID}" \
    -H "X-Monti-Real-Human-ID: ${REAL_HUMAN_ID}" \
    -H "X-Monti-Container-ID: ${CONTAINER_ID}" \
    "${EDGE_ORIGIN}/" > "${TMP_CODE}" || true
  HTTP_CODE=$(cat "${TMP_CODE}")
  echo "[0XMONTI.NET] Origin=${EDGE_ORIGIN} | ProtectedHumanID=${REAL_HUMAN_ID} | HTTP=${HTTP_CODE}"
  if grep -qiE '^strict-transport-security:' "${TMP_HDR}"; then
    echo "[0XMONTI.NET] HSTS header verified"
  else
    echo "[0XMONTI.NET] Warning: HSTS header not observed on response"
  fi
  rm -f "${TMP_HDR}" "${TMP_BODY}" "${TMP_CODE}"
}
enable_branch_protection() {
  local BRANCH_NAME="$1"
  if [[ -z "${GITHUB_TOKEN:-}" || "${GITHUB_TOKEN}" == "PASTE_GITHUB_PAT_HERE" ]]; then
    echo "[BRANCH_PROTECTION] Skipped: GITHUB_TOKEN not set in ~/.monti_f841005/..."
    return 0
  fi
  local PAYLOAD TMP_BODY TMP_CODE HTTP_CODE API_URL
  API_URL="https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/branches/${BRANCH_NAME}/protection"
  PAYLOAD=$(cat << 'JSON'
{
  "required_status_checks": null,
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": true,
    "required_approving_review_count": 1
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
JSON
)
  TMP_BODY=$(mktemp)
  TMP_CODE=$(mktemp)
  curl -sS -X PUT "${API_URL}" \
    -H "Accept: application/vnd.github+json" \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    -d "${PAYLOAD}" \
    -o "${TMP_BODY}" -w "%{http_code}" > "${TMP_CODE}"
  HTTP_CODE=$(cat "${TMP_CODE}")
  echo "[BRANCH_PROTECTION] Repo=${GH_OWNER}/${GH_REPO} | Branch=${BRANCH_NAME} | HTTP=${HTTP_CODE}"
  if [[ "${HTTP_CODE}" == "200" ]]; then
    echo "[BRANCH_PROTECTION] Enabled securely (enforce_admins=true, allow_force_pushes=false, allow_deletions=false)"
  elif [[ "${HTTP_CODE}" == "403" ]]; then
    echo "[BRANCH_PROTECTION] 403 Forbidden: Token lacks Administration write permission on ${GH_OWNER}/${GH_REPO}"
  elif [[ "${HTTP_CODE}" == "404" ]]; then
    echo "[BRANCH_PROTECTION] 404 Not Found: Verify repository/branch access for ${GH_OWNER}/${GH_REPO}@${BRANCH_NAME}"
  else
    head -c 300 "${TMP_BODY}" && echo ""
  fi

  rm -f "${TMP_BODY}" "${TMP_CODE}"
}
seal_debug_audit() {
  local SCRIPT_SELF SHA_VAL TS
  SCRIPT_SELF="${VAULT_DIR}/execution-apis/scripts/debug.sh"
  if [[ -f "${SCRIPT_SELF}" ]]; then
    SHA_VAL=$(sha256sum "${SCRIPT_SELF}" | awk '{print $1}')
  else
    SHA_VAL="UNSEALED_LOCAL_RUN"
  fi
  TS=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
  printf '{"timestamp":"%s","event":"DEBUG_0XMONTI_BRANCH_PROTECTION_RUN","hardware_id":"%s","real_human_id":"%s","container":"%s","routing_point":"%s","repo":"%s/%s","branch":"%s","sha256":"%s"}\n' \
    "${TS}" "${HARDWARE_ID}" "${REAL_HUMAN_ID}" "${CONTAINER_ID}" "${ROUTING_POINT}" "${GH_OWNER}" "${GH_REPO}" "${PROTECTED_BRANCH}" "${SHA_VAL}" >> "${AUDIT_LEDGER}"
}
load_token_env
verify_0xmonti_routing
enable_branch_protection "${PROTECTED_BRANCH}"
seal_debug_audit
# ==============================================================================
# MONTI_ANSI_F841005 | FOOTER
# FILE_NAME: debug.sh | SECURE_ROUTING_POINT: 0XMONTI.NET
# REPOSITORY: https://github.com/F841005/execution-apis
# USERNAME: montinode | CONTAINER_ID: F841005WV22ZL01 | REAL_HUMAN_ID: F841005WVR3RL01
# OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
# SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
# ==============================================================================
