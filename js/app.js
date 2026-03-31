function goTo(page) {
  window.location.href = page;
}

/* SAVE MULTIPLE ORDERS */
function saveOrder(order) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("order", JSON.stringify(order));
}

/* PRICE */
function calculatePrice(order) {
  let price = 0;

  if (order.service === "Laundry") {
    const base = order.type === "Dry Cleaning" ? 15 : 10;
    price = base * order.items;
    if (order.express) price += 30;
  }

  if (order.service === "Courier") {
    if (order.size === "Small") price = 40;
    if (order.size === "Medium") price = 70;
    if (order.size === "Large") price = 100;
  }

  return price;
}

/* LAUNDRY */
const laundryForm = document.getElementById("laundryForm");
if (laundryForm) {
  laundryForm.addEventListener("submit", e => {
    e.preventDefault();

    const order = {
      service: "Laundry",
      name: name.value,
      phone: phone.value,
      email: email.value,
      type: laundryType.value,
      items: parseInt(items.value) || 0,
      date: pickupDate.value,
      express: express.checked,
      instructions: instructions.value
    };

    saveOrder(order);
    goTo("summary.html");
  });
}

/* COURIER */
const courierForm = document.getElementById("courierForm");
if (courierForm) {
  courierForm.addEventListener("submit", e => {
    e.preventDefault();

    const order = {
      service: "Courier",
      name: name.value,
      phone: phone.value,
      email: email.value,
      pickup: pickup.value,
      delivery: delivery.value,
      size: size.value
    };

    saveOrder(order);
    goTo("summary.html");
  });
}

/* SUMMARY */
const summary = document.getElementById("summary");
if (summary) {
  const order = JSON.parse(localStorage.getItem("order"));

  if (order) {
    const price = calculatePrice(order);

    summary.innerHTML = `
      <div class="card">
        <p><strong>${order.name}</strong></p>
        <p>${order.service}</p>
        <h2>💰 R${price}</h2>
      </div>
    `;
  }
}

/* HISTORY */
const historyDiv = document.getElementById("history");
if (historyDiv) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  historyDiv.innerHTML = orders.length
    ? orders.map(o => `
      <div class="card">
        <p>${o.service}</p>
        <p>${o.name}</p>
        <p>💰 R${calculatePrice(o)}</p>
      </div>
    `).join("")
    : "<p>No orders yet.</p>";
}

/* CLEAR */
function clearHistory() {
  localStorage.removeItem("orders");
  location.reload();
}

/* TRACKING */
const status = document.getElementById("status");
if (status) {
  const steps = ["📦 Received","🚚 In Progress","📍 On the Way","✅ Delivered"];
  let i = 0;
  setInterval(()=>{status.textContent=steps[i];i=(i+1)%steps.length;},2500);
}