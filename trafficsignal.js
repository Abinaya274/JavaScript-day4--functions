function checkSignal(){


let color = document.getElementById("color").value;


let action;



switch(color){


case "red":

action = "🛑 Stop";

break;



case "yellow":

action = "⚠️ Ready";

break;



case "green":

action = "🟢 Go";

break;



default:

action = "Please select a color";

}



document.getElementById("result").innerHTML = action;


}