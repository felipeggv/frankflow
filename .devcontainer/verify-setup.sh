#!/bin/bash
# =============================================================================
# Devcontainer Setup Verification
#
# Run after rebuild to verify all tools, MCP servers, and plugins are installed.
#
# Usage:
#   ./.devcontainer/verify-setup.sh
# =============================================================================

echo "=== Devcontainer Setup Verification ==="
echo ""

# --- CLIs ---
echo "--- CLI Tools ---"
for cmd in node npm gh claude bd bv uv; do
    if command -v "$cmd" &>/dev/null; then
        echo "[OK]   $cmd"
    else
        echo "[FAIL] $cmd"
    fi
done

echo ""

# --- MCP Servers ---
echo "--- MCP Servers ---"
claude mcp list 2>/dev/null || echo "[WARN] Could not list MCP servers"

echo ""

# --- Plugins ---
echo "--- Enabled Plugins (from settings.json) ---"
python3 -c "
import json, sys
try:
    with open('.claude/settings.json') as f:
        plugins = json.load(f).get('enabledPlugins', {})
    for p, v in sorted(plugins.items()):
        status = 'ON' if v else 'OFF'
        print(f'  [{status}] {p}')
    print(f'\n  Total: {len(plugins)} plugins')
except Exception as e:
    print(f'[WARN] Could not read settings.json: {e}', file=sys.stderr)
" 2>/dev/null || echo "[WARN] Could not read settings.json"

echo ""
echo "=== Verification complete ==="
