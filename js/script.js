document.addEventListener("DOMContentLoaded", () => {
  const totalEl = document.querySelector(".total"); // Total price span

  // Function to calculate and update total price
  function updateTotal() {
    let total = 0;
  document.querySelectorAll(".card-body .unit-price").forEach(priceEl => {
  const cardBody = priceEl.closest(".card-body"); // inner card-body
  const price = Number(priceEl.textContent.replace("$", "").trim());
  const qtyEl = cardBody.querySelector(".quantity");
  const qty = Number(qtyEl.textContent);
  total += price * qty;
});
    totalEl.textContent = total + " $";
  }

  // Plus buttons: increase quantity
  document.querySelectorAll(".fa-plus-circle").forEach(btn => {
    btn.addEventListener("click", () => {
      const cardBody = btn.closest(".card-body");
      const qtyEl = cardBody.querySelector(".quantity");
      qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
      updateTotal();
    });
  });

  // Minus buttons: decrease quantity
  document.querySelectorAll(".fa-minus-circle").forEach(btn => {
    btn.addEventListener("click", () => {
      const cardBody = btn.closest(".card-body");
      const qtyEl = cardBody.querySelector(".quantity");
      let currentQty = parseInt(qtyEl.textContent);
      if (currentQty > 0) {
        qtyEl.textContent = currentQty - 1;
        updateTotal();
      }
    });
  });

  // Trash buttons: remove product card
  document.querySelectorAll(".fa-trash-alt").forEach(btn => {
    btn.addEventListener("click", () => {
      const cardBody = btn.closest(".card");
      cardBody.remove();
      updateTotal();
    });
  });
  // Heart buttons: toggle like (red heart)
  document.querySelectorAll(".fa-heart").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      console.log(btn.classList); // log the class list of the clicked heart

    });
  });

  // Initialize total price
  updateTotal();
});
