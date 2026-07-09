let cartCount = 0;
let total = 0;
let items = [];

function addToCart(product, price) {
  cartCount++;
  total += price;
  items.push(product);

  document.getElementById("cartCount").innerText = cartCount;
  document.getElementById("total").innerText = total;

  alert(product + " imeongezwa cart ✔");
}

function goCheckout() {

  let phone = prompt("Ingiza M-Pesa number:");
  let amount = 100; // test value

  fetch("http://YOUR_SERVER_IP:3000/pay", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      phone: phone,
      amount: amount
    })
  })
  .then(res => res.json())
  .then(data => {
    alert("STK Push sent ✔ Check your phone");
  })
  .catch(err => {
    alert("Error connecting to server");
  });
}
let products = JSON.parse(localStorage.getItem("products")) || [];

let container = document.getElementById("newProducts");

products.forEach(product=>{
container.innerHTML += `

<div class="card">

<img src="${product.image}" class="product-image">

<h3>${product.name}</h3>

<p>${product.desc}</p>

<p class="price">Tsh ${product.price}</p>

<button onclick="addToCart('${product.name}', ${product.price})">
Add to Cart
</button>

</div>

`;

});