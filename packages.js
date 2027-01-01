document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const params = new URLSearchParams(location.search);
  const packageArea = document.getElementById("packages");

  function money(n) {
    return "GH₵" + Number(n).toFixed(2);
  }

  function renderPackages(network) {
    if (!packageArea) return;

    packageArea.innerHTML = "";

    (window.BUNDLE_DATA[network] || []).forEach(([gb, cost, sell]) => {
      const card = document.createElement("article");
      card.className = "package";

      card.innerHTML = `
        <span class="network ${network.toLowerCase()}">${network}</span>
        <h3>${gb}GB Data</h3>
        <div class="price">${money(sell)}</div>
        <div class="meta">Non-expiry package • Proposed price</div>
        <button type="button">Buy bundle</button>
      `;

      card.querySelector("button").addEventListener("click", () => {
        location.href = `checkout.html?network=${encodeURIComponent(network)}&gb=${gb}&price=${sell}&cost=${cost}`;
      });

      packageArea.appendChild(card);
    });
  }

  if (packageArea) {
    const initial = ["MTN", "Telecel", "AT"].includes(params.get("network"))
      ? params.get("network") : "MTN";

    document.querySelectorAll("[data-network]").forEach(button => {
      button.classList.toggle("active", button.dataset.network === initial);

      button.addEventListener("click", () => {
        document.querySelectorAll("[data-network]").forEach(item =>
          item.classList.toggle("active", item === button)
        );
        renderPackages(button.dataset.network);
      });
    });

    renderPackages(initial);
  }

  const summary = document.getElementById("order-summary");

  if (summary) {
    const network = params.get("network");
    const gb = params.get("gb");
    const price = Number(params.get("price"));

    const form = document.getElementById("order-form");
    const result = document.getElementById("result");

    if (!network || !gb || !Number.isFinite(price) || price <= 0) {
      summary.innerHTML = '<p>Please choose a package first. <a href="packages.html">Browse packages</a></p>';
      form.style.display = "none";
      return;
    }

    summary.innerHTML = `
      <h2>${network} ${gb}GB</h2>
      <p class="price">${money(price)}</p>
      <p class="muted">Order total</p>
    `;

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

      button.disabled = false;
      button.textContent = "Create demo order";

      if (error) {
  console.error("FULL DATABASE ERROR:", error);
  result.textContent =
    "Error: " + error.message +
    " | Code: " + error.code +
    " | Details: " + error.details;
  return;
}

      result.innerHTML = `
        <div class="notice success">
          <b>Your order has been saved successfully!</b><br>
          Payment is still pending. No money has been collected and no data has been delivered.
        </div>
      `;

      form.reset();
    });
  }

  const adminBody = document.getElementById("admin-prices");

  if (adminBody) {
    Object.entries(window.BUNDLE_DATA).forEach(([network, rows]) => {
      rows.forEach(([gb, cost, sell]) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${network}</td>
          <td>${gb}GB</td>
          <td>${money(cost)}</td>
          <td>${money(sell)}</td>
          <td>${money(sell - cost)}</td>
        `;
        adminBody.appendChild(tr);
      });
    });
  }
});