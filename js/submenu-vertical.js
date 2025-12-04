document.addEventListener("DOMContentLoaded", () => {
  const iconMenu = document.querySelector(".icon-menu-franja-menu-institucional");
  const menuVertical = document.getElementById("miMenu-superior-franja-menu-institucional");

  iconMenu.addEventListener("click", () => {
    // Alterna la clase 'activo' para mostrar u ocultar el menú
    menuVertical.classList.toggle("activo");
  });
});
