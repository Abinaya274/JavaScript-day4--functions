function checkPatient(){


let age = Number(document.getElementById("age").value);

let weight = Number(document.getElementById("weight").value);



let message;



// Nested If

if(age > 18){


    if(weight > 50){


        message = "Eligible For Treatment ✅";


    }

    else{


        message = "Not Eligible ❌";


    }


}

else{


    message = "Not Eligible ❌";


}



document.getElementById("result").innerHTML = message;


}