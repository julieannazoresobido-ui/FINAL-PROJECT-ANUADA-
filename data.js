const product = [
  {
    image: "aespa.jpg",
    title: "aespa Official Lightstick",
    price: 35.09,
    isAvailable: true,
  },
  {
    image: "blackpink.jpg",
    title: "Blackpink Official Lightstick",
    price: 34.78,
    isAvailable: true,
  },
  {
    image: "le sserafim.jpg",
    title: "LE SSERAFIM Official Lightstick",
    price: 30.50,
    isAvailable: true,
  },
  {
    image: "newjeans.jpg",
    title: "Newjeans Official Lightstick",
    price: 35.09,
    isAvailable: true,
  },
  {
    image: "Itzy.jpg",
    title: "ITZY Official Lightstick",
    price: 34.50,
    isAvailable: true
  },
  {
    image: "Twice.jpg",
    title: "Twice Official Lightstick",
    price: 36.78,
    isAvailable: true,
  }
];

const categories = [...new Set(product.map((item) => { return item }))]

let i = 0;

document.getElementById('root').innerHTML = categories.map((item) => {
  var { image, title, price } = item;
  return (
    `<div class='box'>
      <div class='img-box'>
        <img src="${image}" alt="${title}" class="image" />
      </div>
      <div class='bottom'>
        <p>${title}</p>
        <h2>$ ${price}.00</h2>` +
        "<button onclick='addtocart(" + (i++) + ")'>Add to cart</button>" +
      `</div>
    </div>`
  )
}).join('')

var cart = [];

function addtocart(a) {
  cart.push({ ...categories[a] });
  displaycart();
}
function delElement(a) {
  cart.splice(a, 1);
  displaycart();
}

function displaycart() {
  let j = 0, total = 0;
  document.getElementById("count").innerHTML = cart.length;
  if (cart.length == 0) {
    document.getElementById('cartItem').innerHTML = "Your cart is empty";
    document.getElementById("total").innerHTML = "$ " + 0 + ".00";
  }
  else {
    document.getElementById("cartItem").innerHTML = cart.map((items) => {
      var { image, title, price } = items;
      total = total + price;
      document.getElementById("total").innerHTML = "$ " + total + ".00";
      return (
        `<div class='cart-item'>
          <div class='row-img'>
            <img class='rowimg' src=${image}>
          </div>
          <p style='font-size:12px;'>${title}</p>
          <h2 style='font-size: 15px;'>$ ${price}.00</h2>` +
        "<i class='fa-solid fa-trash' onclick='delElement(" + (j++) + ")'></i></div>"
      );
    }).join('');
  }
}