const btnMinu = document.getElementById("btn-minu");
const btnClose = document.getElementById("btn-close");
const minuNavigation = document.querySelector(".minu-navigation");

const menutoggle = () => {
	btnMinu.classList.toggle("hidden");
	btnClose.classList.toggle("hidden");
	minuNavigation.classList.toggle("hidden");
}

btnMinu.addEventListener("click", () => {
	menutoggle()
});
btnClose.addEventListener("click", () => {
	menutoggle()
});


