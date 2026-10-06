document.addEventListener("DOMContentLoaded", function () {
  const title = document.getElementById("cityTitle");
  const cityInput = document.getElementById("cityInput");

  cityInput.addEventListener("input", function () {
    const cityName = cityInput.value.trim();
    title.textContent = cityName ? "MYCITY: " + cityName.toUpperCase() : "MYCITY: YOUR CITY";
  });

  title.addEventListener("click", function () {
    title.style.transform = "scale(1.1)";
    title.style.transition = "0.3s";
  });
});
