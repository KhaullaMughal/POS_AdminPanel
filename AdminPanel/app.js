document.addEventListener("DOMContentLoaded", () => {
  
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


  const menuItems = document.querySelectorAll("#menu li[data-target]");
  const pages     = document.querySelectorAll(".page");

  menuItems.forEach(item => {
    item.addEventListener("click", () => {
      menuItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      pages.forEach(p => p.classList.remove("active"));
      const target = item.dataset.target;
      document.getElementById(target)?.classList.add("active");

      if (window.innerWidth <= 768) {
        sidebar.classList.remove("active");
      }
    });
  });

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

  if (itemModal) {
    itemModal.addEventListener("click", (e) => {
      if (e.target === itemModal) {
        itemModal.classList.remove("active");
      }
    });
  }


});
