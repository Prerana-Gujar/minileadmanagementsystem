const pool = require("../config/db");
const assignLead = require("../services/leadAssignmentService");

exports.createLead = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      source,
      status,
      notes,
    } = req.body;

    const assigned_to = await assignLead();

    const result = await pool.query(
      `INSERT INTO leads
      (name,email,phone,source,status,assigned_to,notes,created_by)
      VALUES($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *`,
      [
        name,
        email,
        phone,
        source,
        status,
        assigned_to,
        notes,
        req.user.id,
      ]
    );

    await pool.query(
      `INSERT INTO activity_logs
      (lead_id, action, performed_by)
      VALUES($1,$2,$3)`,
      [
        result.rows[0].id,
        "Lead Created",
        req.user.id,
      ]
    );

    res.status(201).json({
      message: "Lead Created",
      lead: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;

    const limit = 5;

    const offset = (page - 1) * limit;

    const search = req.query.search || "";

    const status = req.query.status || "";

    const sort = req.query.sort || "DESC";

    const result = await pool.query(
      `SELECT * FROM leads
       WHERE name ILIKE $1
       AND status ILIKE $2
       ORDER BY created_at ${sort}
       LIMIT $3 OFFSET $4`,
      [
        `%${search}%`,
        `%${status}%`,
        limit,
        offset,
      ]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.updateLead = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      phone,
      source,
      status,
      notes,
    } = req.body;

    const result = await pool.query(
      `UPDATE leads
       SET
       name=$1,
       email=$2,
       phone=$3,
       source=$4,
       status=$5,
       notes=$6
       WHERE id=$7
       RETURNING *`,
      [
        name,
        email,
        phone,
        source,
        status,
        notes,
        id,
      ]
    );

    await pool.query(
      `INSERT INTO activity_logs
      (lead_id, action, performed_by)
      VALUES($1,$2,$3)`,
      [
        id,
        "Lead Updated",
        req.user.id,
      ]
    );

    res.json({
      message: "Lead Updated",
      lead: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM leads WHERE id=$1",
      [id]
    );

    res.json({
      message: "Lead Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalLeads = await pool.query(
      "SELECT COUNT(*) FROM leads"
    );

    const newLeads = await pool.query(
      `SELECT COUNT(*) FROM leads
       WHERE status='New'`
    );

    const closedLeads = await pool.query(
      `SELECT COUNT(*) FROM leads
       WHERE status='Closed'`
    );

    res.json({
      total: totalLeads.rows[0].count,
      new: newLeads.rows[0].count,
      closed: closedLeads.rows[0].count,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};