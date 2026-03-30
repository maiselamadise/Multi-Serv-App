function goTo(page) {
  window.location.href = page;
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
  laundryForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const order = {
      service: "Laundry",
      type: document.getElementById("laundryType").value,
      items: parseInt(document.getElementById("items").value),
      date: document.getElementById("pickupDate").value,
      express: document.getElementById("express").checked,
      instructions: document.getElementById("instructions").value
    };

    localStorage.setItem("order", JSON.stringify(order));
    goTo("summary.html");
  });
}

/* COURIER */
const courierForm = document.getElementById("courierForm");
if (courierForm) {
  courierForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const order = {
      service: "Courier",
      pickup: document.getElementById("pickup").value,
      delivery: document.getElementById("delivery").value,
      size: document.getElementById("size").value
    };

    localStorage.setItem("order", JSON.stringify(order));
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
        <p><strong>Service:</strong> ${order.service}</p>
        ${order.type ? `<p>Type: ${order.type}</p>` : ""}
        ${order.items ? `<p>Items: ${order.items}</p>` : ""}
        ${order.date ? `<p>Date: ${order.date}</p>` : ""}
        ${order.express ? `<p>⚡ Express</p>` : ""}
        ${order.instructions ? `<p>Notes: ${order.instructions}</p>` : ""}
        ${order.pickup ? `<p>Pickup: ${order.pickup}</p>` : ""}
        ${order.delivery ? `<p>Delivery: ${order.delivery}</p>` : ""}
        <h2>💰 R${price}</h2>
      </div>
    `;
  }
}

/* TRACKING */
const status = document.getElementById("status");
if (status) {
  const steps = [
    "📦 Order Received",
    "🚚 In Progress",
    "📍 On the Way",
    "✅ Delivered"
  ];

  let i = 0;

  setInterval(() => {
    status.textContent = steps[i];
    i = (i + 1) % steps.length;
  }, 2500);
}