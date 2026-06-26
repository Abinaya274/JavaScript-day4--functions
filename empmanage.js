let employees = [
    {
        name: "Abinaya",
        id: 101,
        salary: 30000
    },
    {
        name: "Vijay",
        id: 102,
        salary: 60000
    }
];

let table = document.getElementById("employeeTable");

for (let emp of employees) {

    let bonusStatus = "";
    let className = "";

    if (emp.salary >= 50000) {
        bonusStatus = "Employee Eligible For Bonus";
        className = "eligible";
    } else {
        bonusStatus = "Employee Not Eligible For Bonus";
        className = "not-eligible";
    }

    table.innerHTML += `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.id}</td>
            <td>₹${emp.salary}</td>
            <td class="${className}">${bonusStatus}</td>
        </tr>
    `;
}