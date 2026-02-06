#!/bin/bash
# =============================================================================
# Setup Claude Code Memory - Portable across devcontainers
#
# This script creates user-level Claude Code configuration that persists
# within a devcontainer session. Add to any devcontainer's postCreateCommand.
#
# Usage:
#   ./.devcontainer/setup-claude-memory.sh
#
# Or in devcontainer.json postCreateCommand:
#   "bash .devcontainer/setup-claude-memory.sh"
# =============================================================================

set -e

CLAUDE_DIR="$HOME/.claude"
MEMORY_DIR=""

echo ">> Setting up Claude Code memory..."

# Detect project-specific memory directory
# Claude Code uses a hashed path for project memory
WORKSPACE_DIR=$(pwd)
HASHED_PATH=$(echo "$WORKSPACE_DIR" | sed 's|/|-|g')
MEMORY_DIR="$CLAUDE_DIR/projects/$HASHED_PATH/memory"

mkdir -p "$MEMORY_DIR"

# Create MEMORY.md if it doesn't exist
if [ ! -f "$MEMORY_DIR/MEMORY.md" ]; then
    cat > "$MEMORY_DIR/MEMORY.md" << 'MEMEOF'
# Project Memory

## Codebase Exploration Strategy (CRITICAL - always follow)
See: [codebase-exploration-strategy.md](codebase-exploration-strategy.md)

**Quick rules**:
1. **New/large directory** -> Repomix MCP `pack_codebase(compress=true)` first
2. **Specific file/function** -> Glob/Grep/Read directly
3. **Deep investigation** -> Repomix for map, then Read for details
4. **Never** brute-force explore with 30+ tool calls when Repomix handles it in 1
5. **Reuse** Repomix outputIds within same session

## Active Repomix Outputs (current session)
<!-- Updated automatically during sessions -->
MEMEOF
    echo "   Created MEMORY.md"
fi

# Create exploration strategy if it doesn't exist
if [ ! -f "$MEMORY_DIR/codebase-exploration-strategy.md" ]; then
    cat > "$MEMORY_DIR/codebase-exploration-strategy.md" << 'STRATEOF'
# Codebase Exploration Strategy - Hybrid Pattern

## Decision Tree

### 1. REPOMIX MCP (macro view, first contact)
**Trigger**: Exploring directory/codebase with >20 files
**Action**: `pack_codebase(directory, compress=true)`
**Then**: `grep_repomix_output` / `read_repomix_output` for targeted queries

### 2. NATIVE TOOLS (point lookups, edits)
**Trigger**: Known file, specific search, 1-3 files
**Action**: Glob -> Grep -> Read directly

### 3. HYBRID (deep investigation)
**Trigger**: Bugs, refactoring, architecture analysis
**Action**: Repomix for map -> Read for implementation details

### 4. REPOMIX REMOTE (external repos)
**Trigger**: GitHub URLs, external repo analysis
**Action**: `pack_remote_repository(url, compress=true)`

## Rules
1. Never explore large directory (>20 files) with only Glob/Read
2. Never Repomix for single file lookup
3. Always reuse outputId within same session
4. Compress first, decompress only if needed
STRATEOF
    echo "   Created codebase-exploration-strategy.md"
fi

echo ">> Claude Code memory setup complete at: $MEMORY_DIR"
