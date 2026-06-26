let offerGenerator = cashbackOffers();


// Generator Function

function* cashbackOffers(){


yield "10% Cashback 🎁";


yield "20% Cashback 🎉";


yield "50% Cashback 🔥";


yield "Better Luck Next Time 😔";


}



function generateOffer(){


let offer = offerGenerator.next();



if(!offer.done){


document.getElementById("result").innerHTML = offer.value;


}

else{


document.getElementById("result").innerHTML =
"No More Offers";


}


}