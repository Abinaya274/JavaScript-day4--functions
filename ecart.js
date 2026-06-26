let products = [

    {name:"Laptop", price:50000},

    {name:"Mouse", price:1000},

    {name:"Keyboard", price:2000}

];



// Display products

let productList = document.getElementById("products");


products.forEach(product=>{


    productList.innerHTML +=

    `
    <div class="product">

    <span>${product.name}</span>

    <span>₹${product.price}</span>

    </div>

    `;


});




// Function to calculate bill

function calculateBill(){


    let total = 0;


    products.forEach(product=>{

        total += product.price;

    });



    let discount = 0;


    if(total > 5000){

        discount = total * 0.10;

    }



    let finalBill = total - discount;



    document.getElementById("bill").innerHTML =

    `

    <h3>Bill Summary</h3>

    <p>Total : ₹${total}</p>

    <p>Discount : ₹${discount}</p>

    <hr>

    <p><b>Final Amount : ₹${finalBill}</b></p>

    `;


}