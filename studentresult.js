// function calculateResult(){

//     let sub1 = Number(document.getElementById("sub1").value);
//     let sub2 = Number(document.getElementById("sub2").value);
//     let sub3 = Number(document.getElementById("sub3").value);

//     let total = sub1 + sub2 + sub3;
//     let percentage = total / 3;

//     let grade;

//     if(percentage >= 90){
//         grade = "A+";
//     }
//     else if(percentage >= 80){
//         grade = "A";
//     }
//     else if(percentage >= 70){
//         grade = "B";
//     }
//     else if(percentage >= 60){
//         grade = "C";
//     }
//     else{
//         grade = "Fail";
//     }

//     document.getElementById("result").innerHTML = `
//         <p>Total Marks: ${total}</p>
//         <p>Percentage: ${percentage.toFixed(2)}%</p>
//         <p>Grade: ${grade}</p>
//     `;
// }
function calculateResult(){


let name = document.getElementById("name").value;

let mark1 = Number(document.getElementById("mark1").value);
let mark2 = Number(document.getElementById("mark2").value);
let mark3 = Number(document.getElementById("mark3").value);



let total = mark1 + mark2 + mark3;

let percentage = total / 3;


let grade;


if(percentage >= 90){

    grade = "A+";

}

else if(percentage >= 80){

    grade = "A";

}

else if(percentage >= 70){

    grade = "B";

}

else if(percentage >= 60){

    grade = "C";

}

else{

    grade = "Fail";

}



document.getElementById("result").innerHTML =

`
<h3>Result</h3>

<p>Name : ${name}</p>

<p>Total : ${total}/300</p>

<p>Percentage : ${percentage.toFixed(2)}%</p>

<p>Grade : <b>${grade}</b></p>

`;

}