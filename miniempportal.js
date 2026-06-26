// Employee Array

let employees = [];



// Add Employee (CREATE)

function addEmployee(){


let emp = {


id: document.getElementById("id").value,

name: document.getElementById("name").value,

salary: Number(document.getElementById("salary").value)


};



employees.push(emp);



displayMessage("Employee Added Successfully ✅");


}



// View Employee (READ)

function viewEmployees(){


let data = "";



employees.forEach(employee=>{


let bonus = calculateBonus(employee.salary);



data += `

ID : ${employee.id}<br>

Name : ${employee.name}<br>

Salary : ₹${employee.salary}<br>

Bonus : ₹${bonus}<br>

<hr>

`;


});



document.getElementById("output").innerHTML = data;


showCount();

}



// Bonus Function

function calculateBonus(salary){


if(salary > 50000){


return salary * 0.10;


}

else{


return salary * 0.05;


}


}



// Search Employee

function searchEmployee(){


let search = document.getElementById("searchId").value;


let found = employees.find(emp => emp.id == search);



if(found){


displayMessage(

"Employee Found:<br>" +

"Name : "+found.name+

"<br>Salary : ₹"+found.salary

);


}

else{


displayMessage("Employee Not Found ❌");


}


}



// Delete Employee (DELETE)

function deleteEmployee(){


let id = document.getElementById("searchId").value;



employees = employees.filter(emp => emp.id != id);



displayMessage("Employee Deleted Successfully 🗑️");


showCount();

}



// Callback Function

function displayMessage(message, callback){


document.getElementById("output").innerHTML = message;



if(callback){

callback();

}


}



// Total Count

function showCount(){


document.getElementById("count").innerHTML =

"Total Employees : " + employees.length;


}