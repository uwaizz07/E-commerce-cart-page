document.addEventListener("DOMContentLoaded", function () {
  const products = [
    { id: 1, name: "product 1", price: 33.77 },
    { id: 2, name: "product 2", price: 37.73 },
    { id: 3, name: "product 3", price: 77.33 },
  ];

  const cart = [];
  const productlist = this.getElementById("product-list");
  const cartitems = this.getElementById("cart-items");
  const emptycartmessage = this.getElementById("empty-cart");
  const carttotalmessage = this.getElementById("cart-total");
  const totalpricedisplay = this.getElementById("total-price");
  const checkoutbutton = this.getElementById("checkout-btn");

  products.forEach((product) => {
    const productdiv = document.createElement("div");
    productdiv.classList.add("product");
    productdiv.innerHTML = `
    <span>${product.name} - $${product.price}</span>
    <button data-id="${product.id}">Add to cart</button>
    `;

    productlist.appendChild(productdiv);
  });
  productlist.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
      const productid = parseInt(e.target.getAttribute("data-id"));

      const product = products.find((p) => p.id === productid);
      addtocart(product);
    }
  });

  function addtocart(product) {
    cart.push(product);
    rendercart(cart);
  }
  function rendercart() {
    cartitems.innerHTML = "";
    let totalprice = 0;

    if (cart.length > 0) {
      emptycartmessage.classList.add("hidden");
      carttotalmessage.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalprice += item.price;
        const cartitem = document.createElement("div");
        cartitem.innerHTML = `
        ${item.name}- $${item.price}
        `;
        cartitems.appendChild(cartitem);
        totalpricedisplay.textContent = `${totalprice}`;
      });
    } else {
      emptycartmessage.classList.remove("hidden");
      totalpricedisplay.textContent = `$0.00`;
    }
  }
  checkoutbutton.addEventListener("click", function () {
    cart.length = 0;
    alert("check out successfully");
    rendercart();
  });
});
