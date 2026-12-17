let count = localStorage.getItem("visitors");

if (count == null) {
  count = 0;
} else {
  count = parseInt(count) + 1;
}

localStorage.setItem("visitors", count);

document.getElementById("visitor-count").textContent = count;

/Meneu/

function toggleMenu() {  var links = document.getElementById("nav-links");
  links.classList.toggle("show");} 