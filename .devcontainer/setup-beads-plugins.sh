#!/bin/bash
# =============================================================================
# Setup Beads CLIs + Claude Code Plugins
#
# Installs:
#   - bd (beads CLI) - issue tracking with git storage
#   - bv (beads viewer) - TUI dashboard for beads
#   - Claude Code plugin marketplaces and plugins
#
# Usage:
#   ./.devcontainer/setup-beads-plugins.sh
# =============================================================================

set -e

echo ">> Setting up Beads + Claude Code Plugins..."

# ---------------------------------------------------------------------------
# A) Install CLIs
# ---------------------------------------------------------------------------

echo ">> Installing beads CLI (bd)..."
npm install -g @beads/bd

echo ">> Installing beads viewer (bv)..."
curl -fsSL "https://raw.githubusercontent.com/Dicklesworthstone/beads_viewer/main/install.sh?$(date +%s)" | bash || true

# Ensure bv is accessible globally
for loc in "$HOME/.local/bin/bv" "$HOME/go/bin/bv"; do
    [ -x "$loc" ] && sudo ln -sf "$loc" /usr/local/bin/bv && break
done

echo ">> Installing beads-mcp (Python MCP server)..."
"$HOME/.local/bin/uv" tool install beads-mcp 2>/dev/null || pip install beads-mcp 2>/dev/null || \
  echo "   (beads-mcp install skipped - uv/pip unavailable)"

# ---------------------------------------------------------------------------
# B) Initialize beads in repo (if not already initialized)
# ---------------------------------------------------------------------------

cd /workspaces/frankflow-ai-squad

if [ ! -d ".beads" ]; then
  echo ">> Initializing beads in repo..."
  bd init
else
  echo ">> Beads already initialized, skipping bd init."
fi

# ---------------------------------------------------------------------------
# C) Add plugin marketplaces
# ---------------------------------------------------------------------------

echo ">> Adding Claude Code plugin marketplaces..."

claude plugin marketplace add EveryInc/compound-engineering-plugin 2>/dev/null || \
  echo "   (every-marketplace already added or unavailable)"

claude plugin marketplace add wshobson/agents 2>/dev/null || \
  echo "   (claude-code-workflows already added or unavailable)"

claude plugin marketplace add steveyegge/beads 2>/dev/null || \
  echo "   (beads-marketplace already added or unavailable)"

# ---------------------------------------------------------------------------
# D) Install plugins
# ---------------------------------------------------------------------------

echo ">> Installing Claude Code plugins..."

# compound-engineering
claude plugin install compound-engineering@every-marketplace 2>/dev/null || \
  echo "   (compound-engineering already installed or unavailable)"

# wshobson/agents (25 plugins)
WSHOBSON_PLUGINS=(
  git-pr-workflows
  code-review-ai
  debugging-toolkit
  developer-essentials
  javascript-typescript
  backend-development
  backend-api-security
  database-design
  database-migrations
  api-scaffolding
  api-testing-observability
  unit-testing
  llm-application-dev
  security-compliance
  cicd-automation
  full-stack-orchestration
  observability-monitoring
  code-refactoring
  tdd-workflows
  python-development
  code-documentation
  ui-design
  security-scanning
  comprehensive-review
  performance-testing-review
)

for plugin in "${WSHOBSON_PLUGINS[@]}"; do
  claude plugin install "${plugin}@claude-code-workflows" 2>/dev/null || \
    echo "   (${plugin} already installed or unavailable)"
done

# beads
claude plugin install beads@beads-marketplace 2>/dev/null || \
  echo "   (beads already installed or unavailable)"

# ---------------------------------------------------------------------------
# Verify
# ---------------------------------------------------------------------------

echo ""
echo ">> Verifying installations..."
echo "   bd version: $(bd --version 2>/dev/null || echo 'not found')"
echo "   bv version: $(bv --version 2>/dev/null || echo 'not found')"
echo "   Installed plugins:"
claude plugin list 2>/dev/null || echo "   (could not list plugins)"

echo ""
echo ">> Beads + Plugins setup complete!"
