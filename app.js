var toggleBtn= document.querySelector("#toggle-btn")
var navBar= document.querySelector(".header-container ul")



toggleBtn.addEventListener(
    "click",
    function () {
        navBar.classList.toggle('openMenu')
        toggleBtn.classList.toggle('fa-bars')
        toggleBtn.classList.toggle('fa-xmark')
    }
)