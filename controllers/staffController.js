const pool = require("../config/db");
const allowedDepartments = ["IT", "HR", "Finance & Accounts", "Operations"];
const allowedEmployeeTypes = ["Full-Time", "Part-Time"];

function validateStaff(data) {
  const errors = {};

  if (!data.staff_id || data.staff_id.trim() === "") {
    errors.staff_id = ["Staff ID is required."];
  }

  if (!data.first_name || data.first_name.trim() === "") {
    errors.first_name = ["First name is required."];
  }

  if (!data.last_name || data.last_name.trim() === "") {
    errors.last_name = ["Last name is required."];
  }

  if (!data.email || data.email.trim() === "") {
    errors.email = ["Email is required."];
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email)) {
      errors.email = ["Email must be valid."];
    }
  }

  if (!data.number || data.number.trim() === "") {
    errors.number = ["Number is required."];
  }

  if (!data.department || !allowedDepartments.includes(data.department)) {
    errors.department = ["Department is invalid."];
  }

  if (!data.employee_type || !allowedEmployeeTypes.includes(data.employee_type)) {
    errors.employee_type = ["Employee type is invalid."];
  }

  return errors;
}

exports.getAllStaff = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM staff WHERE deleted_at IS NULL ORDER BY id DESC"
    );

    res.json({
      success: true,
      message: "Staff retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve staff",
      error: error.message,
    });
  }
};

exports.getSingleStaff = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM staff WHERE id = $1 AND deleted_at IS NULL",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff not found",
      });
    }

    res.json({
      success: true,
      message: "Staff retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve staff",
      error: error.message,
    });
  }
};

exports.createStaff = async (req, res) => {
  const {
    staff_id,
    first_name,
    last_name,
    email,
    number,
    department,
    employee_type,
  } = req.body;

  const errors = validateStaff(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  try {
    const duplicateCheck = await pool.query(
      "SELECT * FROM staff WHERE (email = $1 OR staff_id = $2) AND deleted_at IS NULL",
      [email, staff_id]
    );

    if (duplicateCheck.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Duplicate email or staff ID found",
      });
    }

    const result = await pool.query(
      `INSERT INTO staff (staff_id, first_name, last_name, email, number, department, employee_type)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [staff_id, first_name, last_name, email, number, department, employee_type]
    );

    res.status(201).json({
      success: true,
      message: "Staff created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create staff",
      error: error.message,
    });
  }
};

exports.updateStaff = async (req, res) => {
  const { id } = req.params;
  const {
    staff_id,
    first_name,
    last_name,
    email,
    number,
    department,
    employee_type,
  } = req.body;

  const errors = validateStaff(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  try {
    const duplicateCheck = await pool.query(
      `SELECT * FROM staff
       WHERE (email = $1 OR staff_id = $2)
       AND id != $3
       AND deleted_at IS NULL`,
      [email, staff_id, id]
    );

    if (duplicateCheck.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Duplicate email or staff ID found",
      });
    }

    const result = await pool.query(
      `UPDATE staff
       SET staff_id = $1,
           first_name = $2,
           last_name = $3,
           email = $4,
           number = $5,
           department = $6,
           employee_type = $7,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $8 AND deleted_at IS NULL
       RETURNING *`,
      [staff_id, first_name, last_name, email, number, department, employee_type, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff not found",
      });
    }

    res.json({
      success: true,
      message: "Staff updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update staff",
      error: error.message,
    });
  }
};

exports.deleteStaff = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `UPDATE staff
       SET deleted_at = CURRENT_TIMESTAMP,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Staff not found or already deleted",
      });
    }

    res.json({
      success: true,
      message: "Staff deleted successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete staff",
      error: error.message,
    });
  }
};