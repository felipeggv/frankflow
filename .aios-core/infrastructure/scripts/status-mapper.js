// File: common/utils/status-mapper.js

/**
 * Status Mapper - Bidirectional status mapping between AIOS and ClickUp
 *
 * Adapted for Vitascience [Area] IA folder statuses:
 * backlog, ready, doing, in review, blocked, testing, cancelled, done
 *
 * AIOS uses story-level statuses (Draft, In Progress, etc.)
 * ClickUp uses the folder's native statuses above.
 *
 * CRITICAL: Stories use ClickUp custom field "story-status", NOT native status.
 * Tasks in the /project: workflow use native ClickUp status.
 * Epics use the native ClickUp status field.
 */

const STATUS_MAPPING = {
  // AIOS story statuses -> ClickUp native statuses
  AIOS_TO_CLICKUP: {
    'Draft': 'backlog',
    'Ready for Review': 'in review',
    'Review': 'in review',
    'In Progress': 'doing',
    'Done': 'done',
    'Blocked': 'blocked',
    'Testing': 'testing',
    'Ready': 'ready',
    'Cancelled': 'cancelled',
  },
  // ClickUp native statuses -> AIOS story statuses
  CLICKUP_TO_AIOS: {
    'backlog': 'Draft',
    'ready': 'Ready',
    'doing': 'In Progress',
    'in review': 'Ready for Review',
    'blocked': 'Blocked',
    'testing': 'Testing',
    'cancelled': 'Cancelled',
    'done': 'Done',
  },
};

// ClickUp native status flow (ordered)
const CLICKUP_STATUS_FLOW = [
  'backlog',
  'ready',
  'doing',
  'in review',
  'blocked',
  'testing',
  'cancelled',
  'done',
];

/**
 * Maps an AIOS story status to ClickUp native status
 *
 * @param {string} aiosStatus - Local .md file status
 * @returns {string} ClickUp native status value
 */
function mapStatusToClickUp(aiosStatus) {
  const mapped = STATUS_MAPPING.AIOS_TO_CLICKUP[aiosStatus];

  if (!mapped) {
    console.warn(`Unknown AIOS status: ${aiosStatus}, using as-is`);
    return aiosStatus;
  }

  return mapped;
}

/**
 * Maps a ClickUp native status to AIOS story status
 *
 * @param {string} clickupStatus - ClickUp native status value
 * @returns {string} Local .md file status
 */
function mapStatusFromClickUp(clickupStatus) {
  const mapped = STATUS_MAPPING.CLICKUP_TO_AIOS[clickupStatus];

  if (!mapped) {
    console.warn(`Unknown ClickUp status: ${clickupStatus}, using as-is`);
    return clickupStatus;
  }

  return mapped;
}

/**
 * Validates if a status is a valid AIOS story status
 */
function isValidAIOSStatus(status) {
  return Object.keys(STATUS_MAPPING.AIOS_TO_CLICKUP).includes(status);
}

/**
 * Validates if a status is a valid ClickUp native status
 */
function isValidClickUpStatus(status) {
  return Object.keys(STATUS_MAPPING.CLICKUP_TO_AIOS).includes(status);
}

/**
 * Gets all valid AIOS story statuses
 */
function getValidAIOSStatuses() {
  return Object.keys(STATUS_MAPPING.AIOS_TO_CLICKUP);
}

/**
 * Gets all valid ClickUp native statuses (ordered)
 */
function getValidClickUpStatuses() {
  return CLICKUP_STATUS_FLOW;
}

module.exports = {
  mapStatusToClickUp,
  mapStatusFromClickUp,
  isValidAIOSStatus,
  isValidClickUpStatus,
  getValidAIOSStatuses,
  getValidClickUpStatuses,
  CLICKUP_STATUS_FLOW,
  STATUS_MAPPING,
};
