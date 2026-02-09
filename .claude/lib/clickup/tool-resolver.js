/**
 * @fileoverview Tool Resolver - Lightweight MCP tool accessor
 *
 * Provides access to ClickUp MCP tools via global references.
 * Lightweight wrapper around global MCP tool references.
 */

/**
 * Resolve MCP tool functions by name
 *
 * @param {string} toolName - Tool identifier (e.g., 'clickup')
 * @returns {Promise<object>} Object with tool function references
 * @throws {Error} If tool name is not supported
 */
async function resolveTool(toolName) {
  switch (toolName) {
    case 'clickup':
      return {
        updateTask: global.mcp__clickup__update_task,
        createComment: global.mcp__clickup__create_task_comment,
        getTask: global.mcp__clickup__get_task,
        createTask: global.mcp__clickup__create_task,
        getWorkspaceTasks: global.mcp__clickup__get_workspace_tasks,
      };

    default:
      throw new Error(`Unknown tool: ${toolName}. Supported: clickup`);
  }
}

module.exports = { resolveTool };
