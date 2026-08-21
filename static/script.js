async function loadEmployees() {
    try {
        const response = await fetch("/employees");

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        const employees = await response.json();

        const table = document.getElementById("employeeTable");

        table.innerHTML = "";

        employees.forEach(employee => {

            table.innerHTML += `
                <tr>
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.role}</td>

                    <td>
                        <button
                            onclick="editEmployee(${employee.id})">
                            ✏️ Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteEmployee(${employee.id})">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>
            `;
        });

        document.getElementById("totalEmployees").textContent =
            employees.length;

        document.getElementById("activeEmployees").textContent =
            employees.length;

    } catch (error) {
        console.error(error);
        alert("Unable to load employees");
    }
}


async function addEmployee() {

    const name = document.getElementById("name").value.trim();
    const role = document.getElementById("role").value.trim();

    if (!name || !role) {
        alert("Please enter employee name and role");
        return;
    }

    try {

        const response = await fetch("/employees", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                role: role
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add employee");
        }

        alert("Employee added successfully! 🎉");

        document.getElementById("name").value = "";
        document.getElementById("role").value = "";

        loadEmployees();

    } catch (error) {

        console.error(error);
        alert("Unable to add employee");
    }
}


/* EDIT EMPLOYEE */

async function editEmployee(id) {

    const newName = prompt("Enter new employee name:");

    if (newName === null) {
        return;
    }

    const newRole = prompt("Enter new employee role:");

    if (newRole === null) {
        return;
    }

    if (!newName.trim() || !newRole.trim()) {

        alert("Name and role cannot be empty");

        return;
    }

    try {

        const response = await fetch(`/employees/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: newName.trim(),
                role: newRole.trim()
            })
        });

        if (!response.ok) {

            const errorText = await response.text();

            console.log(errorText);

            throw new Error("Update failed");
        }

        alert("Employee updated successfully! ✅");

        loadEmployees();

    } catch (error) {

        console.error(error);

        alert("Unable to update employee");
    }
}


/* DELETE EMPLOYEE */

async function deleteEmployee(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this employee?");

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/employees/${id}`, {

            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Employee deleted successfully! 🗑️");

        loadEmployees();

    } catch (error) {

        console.error(error);

        alert("Unable to delete employee");
    }
}


/* Load employees when page opens */

loadEmployees();