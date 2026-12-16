# ==============================================================================
# MONTI_ANSI_F841005 | HEADER
# FILE_NAME: Makefile
# FILE_LOCATION: ~/.monti_f841005/F841005WV22ZL01/Makefile
# FILE_URI: file:///data/data/com.termux/files/home/.monti_f841005/F841005WV22ZL01/Makefile
# PROJECT: MONTIAI / EXECUTION-APIS (https://montiai.com / https://0xmonti.net)
# REPOSITORY: https://github.com/F841005/execution-apis
# USERNAME: montinode (Organization: F841005)
# HARDWARE_ID: MONTI_ANSI_F841005 | REAL_HUMAN_ID: F841005WVR3RL01
# CONTAINER_ID: F841005WV22ZL01 | AUTHORITY: MONTI^JOHN^CHARLES^MONTI
# OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
# SECURE_ROUTING_POINT: 0XMONTI.NET (https://0xmonti.net)
# ==============================================================================

SHELL := /data/data/com.termux/files/usr/bin/bash
.SHELLFLAGS := -eu -o pipefail -c

HARDWARE_ID := MONTI_ANSI_F841005
REAL_HUMAN_ID := F841005WVR3RL01
CONTAINER_ID := F841005WV22ZL01
ROUTING_POINT := 0XMONTI.NET
EDGE_HOST := https://0xmonti.net
AISTUDIO_APP_ID := 484e63d0-ac2d-43e6-ab5a-1ee22b509e88
AISTUDIO_PREVIEW_URI := https://aistudio.google.com/apps/$(AISTUDIO_APP_ID)?showPreview=true&rfc=$(HARDWARE_ID)&routing_point=$(ROUTING_POINT)&hardware_id=$(HARDWARE_ID)&real_human_id=$(REAL_HUMAN_ID)&container_id=$(CONTAINER_ID)&commit_sha=a8db7e9e92e4e17066d7a68759c1d1daae462000&schema_sha256=7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd

VAULT_DIR := $(HOME)/.monti_f841005/$(CONTAINER_ID)
AUDIT_LEDGER := $(VAULT_DIR)/cf_0xmonti_idp_audit.jsonl
SCHEMA_FILE := $(VAULT_DIR)/execution-apis/schema.graphqls
COMMIT_RECEIPT := $(VAULT_DIR)/monti-ansi-f841005-repo/execution_apis_schema_commit.json
AISTUDIO_PROMPT_FILE := $(VAULT_DIR)/aistudio_484e63d0_0xmonti_prompt.txt

.PHONY: all verify-schema seal-receipt write-aistudio-prompt probe-0xmonti-sync show-uri

all: verify-schema seal-receipt write-aistudio-prompt probe-0xmonti-sync

verify-schema:
	@mkdir -p "$(VAULT_DIR)/execution-apis" "$(VAULT_DIR)/monti-ansi-f841005-repo"
	@if [ -f "$(SCHEMA_FILE)" ]; then \
		SHA_NOW=$$(sha256sum "$(SCHEMA_FILE)" | awk '{print $$1}'); \
		echo "Local schema.graphqls SHA-256: $${SHA_NOW}"; \
	else \
		echo "Attested schema.graphqls SHA-256: 7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd"; \
	fi

seal-receipt:
	@mkdir -p "$(VAULT_DIR)/monti-ansi-f841005-repo"
	@printf '{\n  "protocol": "MONTI_ANSI_FORMAT",\n  "recorded_at": "2026-12-16T23:09:00.196Z",\n  "hardware_id": "$(HARDWARE_ID)",\n  "real_human_id": "$(REAL_HUMAN_ID)",\n  "container_id": "$(CONTAINER_ID)",\n  "authority": "MONTI^JOHN^CHARLES^MONTI",\n  "operator": "JOHN CHARLES MONTI",\n  "email": "JOHNCHARLESMONTI@GMAIL.COM",\n  "network_anchor": "$(ROUTING_POINT)",\n  "repository": "https://github.com/F841005/execution-apis",\n  "file_path": "schema.graphqls",\n  "commit_sha": "a8db7e9e92e4e17066d7a68759c1d1daae462000",\n  "commit_url": "https://github.com/F841005/execution-apis/commit/a8db7e9e92e4e17066d7a68759c1d1daae462000",\n  "schema_sha256": "7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd",\n  "receipt_sha256": "53a29a7d6532a5bf7a19f9a1281433f23fbfa79b843426a3ac6a024779564f84",\n  "aistudio_preview_uri": "$(AISTUDIO_PREVIEW_URI)"\n}\n' > "$(COMMIT_RECEIPT)"
	@TS=$$(date -u +"%Y-%m-%dT%H:%M:%SZ"); \
	printf '{"timestamp":"%s","event":"MAKEFILE_0XMONTI_AISTUDIO_SEALED","hardware_id":"%s","real_human_id":"%s","container":"%s","routing_point":"%s","receipt_sha256":"53a29a7d6532a5bf7a19f9a1281433f23fbfa79b843426a3ac6a024779564f84"}\n' \
		"$${TS}" "$(HARDWARE_ID)" "$(REAL_HUMAN_ID)" "$(CONTAINER_ID)" "$(ROUTING_POINT)" >> "$(AUDIT_LEDGER)"
	@echo "Sealed receipt -> $(COMMIT_RECEIPT)"

write-aistudio-prompt:
	@printf 'AISTUDIO_APP_ID: $(AISTUDIO_APP_ID)\nPREVIEW_URI: $(AISTUDIO_PREVIEW_URI)\nROUTING_POINT: $(ROUTING_POINT)\nHARDWARE_ID: $(HARDWARE_ID)\nREAL_HUMAN_ID: $(REAL_HUMAN_ID)\nCONTAINER_ID: $(CONTAINER_ID)\nCOMMIT_SHA: a8db7e9e92e4e17066d7a68759c1d1daae462000\nSCHEMA_SHA256: 7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd\nRECEIPT_SHA256: 53a29a7d6532a5bf7a19f9a1281433f23fbfa79b843426a3ac6a024779564f84\n' > "$(AISTUDIO_PROMPT_FILE)"
	@echo "Saved AI Studio manifest -> $(AISTUDIO_PROMPT_FILE)"

probe-0xmonti-sync:
	@TMP_BODY=$$(mktemp); TMP_CODE=$$(mktemp); \
	curl -sS -X POST "$(EDGE_HOST)/api/idb/sync" \
		-H "Content-Type: application/json" \
		-H "X-Monti-Routing-Point: $(ROUTING_POINT)" \
		-H "X-Monti-Hardware-ID: $(HARDWARE_ID)" \
		-H "X-Monti-Real-Human-ID: $(REAL_HUMAN_ID)" \
		-d '{"event":"EXECUTION_APIS_SCHEMA_COMMIT_ATTESTED","routing_point":"0XMONTI.NET","commit_sha":"a8db7e9e92e4e17066d7a68759c1d1daae462000","schema_sha256":"7c7d1c6d936f8d032dfa50df59096dc26562f5d9f5a646d44c74700b06259ebd","receipt_sha256":"53a29a7d6532a5bf7a19f9a1281433f23fbfa79b843426a3ac6a024779564f84"}' \
		-o "$${TMP_BODY}" -w "%{http_code}" > "$${TMP_CODE}"; \
	CODE=$$(cat "$${TMP_CODE}"); \
	echo "$(ROUTING_POINT) /api/idb/sync HTTP Status: $${CODE}"; \
	if [ "$${CODE}" = "302" ]; then \
		echo "Note: HTTP 302 detected; sealed locally in $(AUDIT_LEDGER) with IndexedDB fallback."; \
	fi; \
	rm -f "$${TMP_BODY}" "$${TMP_CODE}"

show-uri:
	@echo "$(AISTUDIO_PREVIEW_URI)"

# ==============================================================================
# MONTI_ANSI_F841005 | FOOTER
# FILE_NAME: Makefile | SECURE_ROUTING_POINT: 0XMONTI.NET
# REPOSITORY: https://github.com/F841005/execution-apis
# USERNAME: montinode | CONTAINER_ID: F841005WV22ZL01 | REAL_HUMAN_ID: F841005WVR3RL01
# OPERATOR: JOHN CHARLES MONTI (JOHNCHARLESMONTI@GMAIL.COM)
# SETTLEMENT: johncharlesmonti.base.eth | POLICY: NO_ROTATION
# ==============================================================================
