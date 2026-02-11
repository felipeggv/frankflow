# MCP Server Usage Rules

## CRITICAL: Tool Selection Priority

ALWAYS prefer native Claude Code tools over MCP servers:

| Task | USE THIS | NOT THIS |
|------|----------|----------|
| Read files | `Read` tool | MCP servers |
| Write files | `Write` / `Edit` tools | MCP servers |
| Run commands | `Bash` tool | MCP servers |
| Search files | `Glob` tool | MCP servers |
| Search content | `Grep` tool | MCP servers |

## MCP Servers Available

### repomix (Universal)
- **Use for**: File exploration, codebase analysis, compressed code review
- **Transport**: stdio
- **When**: Large directory exploration (>20 files), codebase overview

### docs-mcp-server (Universal)
- **Use for**: Documentation indexing and semantic search
- **Transport**: HTTP (porta 6280)
- **When**: Looking up library docs, framework references

### beads (Universal)
- **Use for**: Issue tracking, task management
- **Transport**: stdio
- **When**: Creating/updating/listing tasks programmatically

## Rationale

- **Native tools** execute on the LOCAL system
- Native tools are faster and more reliable for local file operations
- MCP servers add capabilities not available natively (search, indexing, task tracking)
- Use MCP servers for their specialized capabilities, not as replacements for native tools
