#!/bin/bash
# =============================================================================
# Setup Claude Code MCP Servers
#
# Configures MCP servers for Claude Code:
# - Repomix: codebase exploration
# - docs-mcp-server: documentation fetcher/indexer (HTTP mode with Web UI)
# - beads: issue tracker
#
# Usage:
#   ./.devcontainer/setup-mcp.sh
# =============================================================================

set -e

echo ">> Setting up Claude Code MCP Servers..."

# ─── Load .env if exists (for OPENAI_API_KEY and other secrets) ───
ENV_FILE="/workspaces/frankflow-ai-squad/.env"
if [[ -f "$ENV_FILE" ]]; then
  echo ">> Loading environment variables from .env..."
  set -a
  source "$ENV_FILE"
  set +a
fi

# ─── Repomix MCP (stdio - stateless, no server needed) ───
echo ">> Adding Repomix MCP server..."
claude mcp add repomix -- npx -y repomix --mcp

# ─── docs-mcp-server (HTTP mode with background server + Web UI) ───
echo ">> Setting up docs-mcp-server..."

# Pre-install the package to avoid npx delay on first use
echo ">> Pre-installing @arabold/docs-mcp-server..."
npm install -g @arabold/docs-mcp-server@latest 2>/dev/null || npx -y @arabold/docs-mcp-server@latest --version >/dev/null 2>&1

# Build the startup command with optional OPENAI_API_KEY
DOCS_SERVER_CMD="npx -y @arabold/docs-mcp-server@latest --protocol http --host 127.0.0.1 --port 6280"

# Start the docs-mcp-server as a background service
echo ">> Starting docs-mcp-server on http://localhost:6280 ..."
DOCS_LOG="/tmp/docs-mcp-server.log"

# Kill any existing instance
pkill -f "docs-mcp-server.*--protocol http" 2>/dev/null || true
sleep 1

# Start with env vars inherited (OPENAI_API_KEY from .env if available)
nohup $DOCS_SERVER_CMD > "$DOCS_LOG" 2>&1 &
DOCS_PID=$!
echo "$DOCS_PID" > /tmp/docs-mcp-server.pid
echo ">> docs-mcp-server started (PID: $DOCS_PID, log: $DOCS_LOG)"

# Wait for server to be ready (max 30s)
echo -n ">> Waiting for server to be ready"
for i in $(seq 1 30); do
  if curl -sf http://localhost:6280 > /dev/null 2>&1; then
    echo " OK!"
    break
  fi
  echo -n "."
  sleep 1
done

if ! curl -sf http://localhost:6280 > /dev/null 2>&1; then
  echo ""
  echo ">> WARNING: docs-mcp-server did not start in time. Check $DOCS_LOG"
  echo ">> Falling back to stdio MCP mode..."
  claude mcp add docs-mcp-server -- npx -y @arabold/docs-mcp-server@latest mcp --protocol stdio
else
  # Register MCP to connect to the running server via HTTP
  echo ">> Registering docs-mcp-server MCP (HTTP transport)..."
  claude mcp add --transport http docs-mcp-server http://localhost:6280/mcp
  echo ">> Web UI available at: http://localhost:6280"
fi

# ─── beads MCP server (issue tracker integration) ───
echo ">> Adding beads MCP server..."
claude mcp add beads -- beads-mcp 2>/dev/null || true

# ─── Verify ───
echo ""
echo ">> Verifying installed MCP servers..."
claude mcp list

echo ""
echo ">> MCP setup complete!"
echo ">> docs-mcp-server Web UI: http://localhost:6280"
if [[ -n "$OPENAI_API_KEY" ]]; then
  echo ">> Embeddings: ENABLED (OpenAI text-embedding-3-small)"
else
  echo ">> Embeddings: DISABLED (add OPENAI_API_KEY to .env for semantic search)"
fi
