#!/bin/bash
# =============================================================================
# Setup Claude Code MCP Servers - Repomix
#
# This script configures Model Context Protocol (MCP) servers for Claude Code.
# Currently sets up Repomix for efficient codebase exploration.
#
# Usage:
#   ./.devcontainer/setup-mcp.sh
#
# Or in devcontainer.json postCreateCommand:
#   "bash .devcontainer/setup-mcp.sh"
# =============================================================================

set -e

echo ">> Setting up Claude Code MCP Servers..."

# Add Repomix MCP
echo ">> Adding Repomix MCP server..."
claude mcp add repomix -- npx -y repomix --mcp

# Verify MCP was added
echo ">> Verifying installed MCP servers..."
claude mcp list

echo ">> MCP setup complete!"
