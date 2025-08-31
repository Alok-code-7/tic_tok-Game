'use string'



// navbar toggle in mobile


const  /**  {node element} */ $navebar = document.querySelector("[data-navbar]");
const /**{NodeElement} */     $naveToggler = document.querySelector("[data-nav-toggler]");

$naveToggler.addEventListener("click", () => $navebar.classList.toggle("active"));



/**
 * header scroll state
 */

const /**{NodeElement} */ $header = document.querySelector("[data-header]");

window.addEventListener("scroll", e => {
    $header.classList[window.scrollY > 50 ? "add" : "remove"]("active")
});



/**
 * Add to favorite button toggle
 */

const /**{Nodelist} */ $toggleBtns = document.querySelectorAll("[ data-toggle-btn]")

$toggleBtns.forEach($toggleBtn => {
    $toggleBtn.addEventListener("click", () => {
        $toggleBtn.classList.toggle("active");
    })
})