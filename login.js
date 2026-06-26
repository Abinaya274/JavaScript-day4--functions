let username = "admin";

let password = "12345";



function login(){


let userInput = document.getElementById("username").value;

let passInput = document.getElementById("password").value;



let result = 

(userInput === username && passInput === password)

? "Login Success ✅"

: "Invalid Credentials ❌";



document.getElementById("message").innerHTML = result;


}