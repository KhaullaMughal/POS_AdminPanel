document.addEventListener("DOMContentLoaded", () => {
  // ── Sidebar Toggle ───────────────────────────────────────────────
  const toggleBtn = document.getElementById("toggleBtn");
  const sidebar   = document.getElementById("sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("active");
      if (window.innerWidth > 768) {
        sidebar.classList.toggle("collapsed");
      }
    });
  }

  // ── Page Navigation ───────────────────────────────────────────────
  const menuItems = document.querySelectorAll("#menu li[data-target]");
  const pages     = document.querySelectorAll(".page");

  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      menuItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      pages.forEach(p => p.classList.remove("active"));
      const target = item.dataset.target;
      document.getElementById(target)?.classList.add("active");

      // Optional: close sidebar on mobile after click
      if (window.innerWidth <= 768) {
        sidebar.classList.remove("active");
      }
    });
  });

  // ── Add Item Modal ────────────────────────────────────────────────
  const addItemBtn     = document.querySelector(".add-item-btn");
  const itemModal      = document.getElementById("itemModal");
  const closeItemModal = document.getElementById("closeItemModal");
  const cancelItemBtn  = document.getElementById("cancelItemBtn");

  if (addItemBtn) {
    addItemBtn.addEventListener("click", () => {
      itemModal.classList.add("active");
    });
  }

  [closeItemModal, cancelItemBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener("click", () => {
        itemModal.classList.remove("active");
      });
    }
  });

  // Close when clicking outside modal content
  if (itemModal) {
    itemModal.addEventListener("click", (e) => {
      if (e.target === itemModal) {
        itemModal.classList.remove("active");
      }
    });
  }

  // ── Future features go here ──────────────────────────────────────
  // Example: Logout button
  // document.querySelector(".logout").addEventListener("click", () => {
  //   alert("Logging out...");
  //   // window.location = "login.html";  or clear localStorage, etc.
  // });

});