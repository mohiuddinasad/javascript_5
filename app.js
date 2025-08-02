let navBar=document.querySelector("#nav");
let up=document.querySelector(".up");
let value=0;
window.addEventListener("scroll", function(e){
    if (window.scrollY < value) {
        navBar.classList.add("active")
    }else{
        navBar.classList.remove("active")
    }
    value=window.scrollY
    if(window.scrollY > 150){
        up.classList.add("up_active")
    }else{
        up.classList.remove("up_active")

    }
})
