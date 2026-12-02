function selectPlan(value) {
  const planField = document.getElementById("plan");
  if (planField) planField.value = value;
}

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(this).entries());
    const orders = JSON.parse(localStorage.getItem("bioOrders") || "[]");

    orders.unshift({
      ...data,
      id: Date.now(),
      date: new Date().toLocaleString("fa-IR")
    });

    localStorage.setItem("bioOrders", JSON.stringify(orders));

    const message = document.getElementById("message");
    if (message) {
      message.textContent = "درخواست در این مرورگر ذخیره شد.";
    }

    this.reset();
  });
}
