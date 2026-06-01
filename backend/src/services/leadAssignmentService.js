const pool = require("../config/db");

let currentAgentIndex = 0;

const assignLead = async () => {
  const agents = await pool.query(
    "SELECT * FROM users WHERE role='agent'"
  );

  if (agents.rows.length === 0) {
    throw new Error("No agents available");
  }

  const assignedAgent =
    agents.rows[currentAgentIndex];

  currentAgentIndex =
    (currentAgentIndex + 1) %
    agents.rows.length;

  return assignedAgent.id;
};

module.exports = assignLead;