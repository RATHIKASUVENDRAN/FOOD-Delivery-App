
function renderCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let table = document.getElementById("table-cart");

  
  table.innerHTML = `
    <tr>
      <th>Food Name</th>
      <th>Price</th>
      <th>Quantity</th>
      <th>Total</th>
      <th>Action</th>
    </tr>
  `;

  let grandTotal = 0;
  cart.forEach((item, index) => {
    let itemTotal = item.price * item.quantity;

    let row = `
      <tr>
        <td>${item.name}</td>
        <td>Rs ${item.price}</td>
        <td>${item.quantity}</td>
        <td>Rs ${itemTotal}</td>
        <td>
          <button onclick="decreaseQuantity(${index})">-</button>
          <button onclick="increaseQuantity(${index})">+</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
    grandTotal += itemTotal;
  });

  document.getElementById("grand-total").innerText =
    "Grand Total: Rs " + grandTotal;
}


function decreaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
  alert("Cart has been cleared!");
}

window.onload = renderCart;
