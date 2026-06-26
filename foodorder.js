function placeOrder(){


    orderProcess(function(message){

        document.getElementById("status").innerHTML += 
        message + "<br>";

    });


}



// Callback Function

function orderProcess(callback){



callback("Order Received 🍽️");



setTimeout(function(){

callback("Food Preparing 👨‍🍳");


},2000);



setTimeout(function(){

callback("Food Delivered 🛵");


},4000);



}