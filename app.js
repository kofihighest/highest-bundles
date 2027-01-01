document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const params = new URLSearchParams(location.search);
  const summary = document.getElementById("order-summary");

  if (!summary) return;

  const form = document.getElementById("order-form");
  const result = document.getElementById("result");

  const network = params.get("network");
  const gb = params.get("gb");
  const price = Number(params.get("price"));

  function money(amount) {
    return "GH₵" + Number(amount).toFixed(2);
  }

  if (!network || !gb || !Number.isFinite(price) || price <= 0) {
    summary.innerHTML =
      '<p>Please choose a package first. <a href="packages.html">Browse packages</a></p>';

    if (form) form.style.display = "none";
    return;
  }

  summary.innerHTML = `
    <h2>${network} ${gb}GB</h2>
    <p class="price">${money(price)}</p>
    <p class="muted">Order total</p>
  `;

  if (!form) return;

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const phone = document.getElementById("phone").value.trim();
    const recipient = document.getElementById("recipient").value;
    const payment = document.getElementById("payment").value;

    if (!/^(0\d{9}|\+233\d{9})$/.test(phone)) {
      alert("Enter a valid Ghana phone number.");
      return;
    }

    const client = window.supabaseClient;

    if (!client) {
      alert("Supabase is not connected yet.");
      return;
    }

    const button = form.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = "Submitting...";

    try {
      const { error } = await client
        .from("orders")
        .insert({
          phone,
          customer_name: recipient,
          network,
          package_size: gb + "GB",
          amount: price,
          payment_method: payment
        });

      if (error) throw error;

      result.innerHTML = `
        <div class="notice success">
          <b>Your order has been saved successfully!</b>
          <p>Payment is still pending. No money has been collected and no data has been delivered.</p>
        </div>
      `;

      form.reset();

    } catch (error) {
      console.error("Order error:", error);
      result.textContent =
        "We could not save your order. Please try again.";

    } finally {
      button.disabled = false;
      button.textContent = "Create demo order";
    }
  });
});