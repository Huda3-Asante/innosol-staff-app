$(document).ready(function () {
  const staffModalElement = document.getElementById("staffModal");
  const viewModalElement = document.getElementById("viewModal");

  const staffModal = new bootstrap.Modal(staffModalElement);
  const viewModal = new bootstrap.Modal(viewModalElement);

  loadStaff();

  $("#openAddModalBtn").click(function () {
    $("#staffModalLabel").text("Add Staff");
    $("#staffForm")[0].reset();
    $("#editId").val("");
  });

  function showAlert(message, type = "success") {
    $("#alertBox").html(`
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `);
  }

  function loadStaff() {
    $.ajax({
      url: "/api/staff",
      method: "GET",
      success: function (response) {
        let rows = "";

        response.data.forEach(function (staff) {
          rows += `
            <tr>
              <td>${staff.id}</td>
              <td>${staff.staff_id}</td>
              <td>${staff.first_name}</td>
              <td>${staff.last_name}</td>
              <td>${staff.email}</td>
              <td>${staff.number}</td>
              <td>${staff.department}</td>
              <td>${staff.employee_type}</td>
              <td>
                <button class="btn btn-sm btn-info viewBtn" data-id="${staff.id}">View</button>
                <button class="btn btn-sm btn-warning editBtn" data-id="${staff.id}">Edit</button>
                <button class="btn btn-sm btn-danger deleteBtn" data-id="${staff.id}">Delete</button>
              </td>
            </tr>
          `;
        });

        $("#staffTableBody").html(rows);
      },
      error: function () {
        showAlert("Could not load staff records.", "danger");
      },
    });
  }

  $("#staffForm").submit(function (e) {
    e.preventDefault();

    const id = $("#editId").val();

    const formData = {
      staff_id: $("#staff_id").val(),
      first_name: $("#first_name").val(),
      last_name: $("#last_name").val(),
      email: $("#email").val(),
      number: $("#number").val(),
      department: $("#department").val(),
      employee_type: $("#employee_type").val(),
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `/api/staff/${id}` : "/api/staff";

    $.ajax({
      url: url,
      method: method,
      contentType: "application/json",
      data: JSON.stringify(formData),
      success: function (response) {
        $("#staffForm")[0].reset();
        $("#editId").val("");
        staffModal.hide();
        loadStaff();
        showAlert(response.message, "success");
      },
      error: function (xhr) {
        const message =
          xhr.responseJSON?.message || "Something went wrong.";
        showAlert(message, "danger");
      },
    });
  });

  $(document).on("click", ".viewBtn", function () {
    const id = $(this).data("id");

    $.ajax({
      url: `/api/staff/${id}`,
      method: "GET",
      success: function (response) {
        const staff = response.data;

        $("#viewStaffBody").html(`
          <p><strong>Staff ID:</strong> ${staff.staff_id}</p>
          <p><strong>First Name:</strong> ${staff.first_name}</p>
          <p><strong>Last Name:</strong> ${staff.last_name}</p>
          <p><strong>Email:</strong> ${staff.email}</p>
          <p><strong>Number:</strong> ${staff.number}</p>
          <p><strong>Department:</strong> ${staff.department}</p>
          <p><strong>Employee Type:</strong> ${staff.employee_type}</p>
        `);

        viewModal.show();
      },
      error: function () {
        showAlert("Could not load staff details.", "danger");
      },
    });
  });

  $(document).on("click", ".editBtn", function () {
    const id = $(this).data("id");

    $.ajax({
      url: `/api/staff/${id}`,
      method: "GET",
      success: function (response) {
        const staff = response.data;

        $("#staffModalLabel").text("Edit Staff");
        $("#editId").val(staff.id);
        $("#staff_id").val(staff.staff_id);
        $("#first_name").val(staff.first_name);
        $("#last_name").val(staff.last_name);
        $("#email").val(staff.email);
        $("#number").val(staff.number);
        $("#department").val(staff.department);
        $("#employee_type").val(staff.employee_type);

        staffModal.show();
      },
      error: function () {
        showAlert("Could not load staff for editing.", "danger");
      },
    });
  });

  $(document).on("click", ".deleteBtn", function () {
    const id = $(this).data("id");

    const confirmDelete = confirm("Are you sure you want to delete this staff record?");
    if (!confirmDelete) {
      return;
    }

    $.ajax({
      url: `/api/staff/${id}`,
      method: "DELETE",
      success: function (response) {
        loadStaff();
        showAlert(response.message, "success");
      },
      error: function () {
        showAlert("Could not delete staff record.", "danger");
      },
    });
  });
});