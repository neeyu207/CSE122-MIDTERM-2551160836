// Bài thi CSE122: viết JavaScript tại đây.
const cart = [];
const cartItems = document.getElementById("cart-items");
const form = document.getElementById("checkout-form");
const message = document.getElementById("form-message");
const money = (n) => n.toLocaleString("vi-VN") + " đ";

function renderCart() {
  cartItems.innerHTML = "";
  let count = 0;
  let total = 0;
  cart.forEach((item, i) => {
    count += item.qty;
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${money(item.price)}</td>
        <td>
          <button type="button" class="btn btn-sm btn-light" data-action="minus" data-index="${i}">−</button>
          ${item.qty}
          <button type="button" class="btn btn-sm btn-light" data-action="plus" data-index="${i}">+</button>
        </td>
        <td>${money(item.price * item.qty)}</td>
        <td><button type="button" class="btn btn-sm btn-link text-danger" data-action="remove" data-index="${i}">Xóa</button></td>
      </tr>`;
  });

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = money(total);
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const name = card.dataset.name;
    const item = cart.find((x) => x.name === name);
    if (item) item.qty++;
    else cart.push({ name, price: Number(card.dataset.price), qty: 1 });
    renderCart();
  });
});

cartItems.addEventListener("click", (e) => {
  const { action, index } = e.target.dataset;
  if (!action) return;
  const item = cart[index];
  if (action === "plus") item.qty++;
  if (action === "minus") item.qty--;
  if (action === "remove" || item.qty === 0) cart.splice(index, 1);
  renderCart();
});

document.getElementById("clear-cart").addEventListener("click", () => {
  cart.length = 0;
  renderCart();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelectorAll("input").forEach((input) => (input.value = input.value.trim()));
  const valid = form.checkValidity();
  form.classList.add("was-validated");

  if (!valid) {
    message.className = "mt-3 text-danger";
    message.textContent = "Vui lòng kiểm tra lại thông tin.";
  } else if (cart.length === 0) {
    message.className = "mt-3 text-danger";
    message.textContent = "Giỏ hàng đang trống.";
  } else {
    message.className = "mt-3 text-success";
    message.textContent = "Đặt hàng thành công!";
    cart.length = 0;
    renderCart();
    form.reset();
    form.classList.remove("was-validated");
  }
});