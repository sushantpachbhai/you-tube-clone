let lighticon = document.querySelector(".light-icon");
let baricon = document.querySelector(".bar-icon");

// window.addEventListener("scroll",()=>{
//     document.querySelector(".header").style.backgroundColor="black"
//     document.querySelector(".header").style.color="white"
    
// });

lighticon.addEventListener("click",()=>{
    document.querySelector("body").classList.toggle("background-black");
    lighticon.classList.toggle("fa-moon");
    lighticon.classList.toggle("fa-sun");
});

baricon.addEventListener("click",()=>{
    document.querySelector(".sidebar").classList.toggle("pressed");
    document.querySelector(".whole-container").classList.toggle("wholewidth")
    document.querySelector(".header").classList.toggle("wholewidthofheader")
});