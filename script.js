let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  document.getElementById("cart-count").textContent = cart.length;
  alert(name + " added to your cart! 🍔");
}

function showCart() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let total = 0;
  let message = "YOUR CART 🛒\n\n";

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - ₹${item.price}\n`;
    total += item.price;
  });

  message += `\nTotal: ₹${total}`;
  alert(message);
}
