function withdraw(){


// Taking input using prompt

let balance = Number(prompt("Enter your account balance:"));

let amount = Number(prompt("Enter withdrawal amount:"));



let message;



// Checking balance

if(amount <= balance && amount > 0){


    let remaining = balance - amount;


    message = 
    "Withdrawal Successful ✅ <br>" +
    "Withdrawn Amount: ₹" + amount +
    "<br>Remaining Balance: ₹" + remaining;


}

else if(amount > balance){


    message = "Insufficient Balance ❌";


}

else{


    message = "Invalid Withdrawal Amount ❌";


}



document.getElementById("result").innerHTML = message;


}