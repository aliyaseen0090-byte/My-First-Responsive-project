

// document.querySelector("nav-items").scrollIntoView({
    // behavior:"smooth"
// })
window.scrollBy({  behavior: 'smooth' });
function opennav(){
    document.getElementById("mob-nav").style.display = "block"
}
function closeMobMenu(){
    document.getElementById('mob-nav').style.display = "none"
}
function zoom(){
    document.getElementById("zoom-id").style.display = "block"
}
function closeimg(){
    document.getElementById("zoom-id").style.display = "none"
}
function zoom2(){
    document.getElementById("zoom-id-2").style.display = "block"
}
function closeimg2(){
    document.getElementById("zoom-id-2").style.display = "none"
}
function closeanywhere(){
    document.getElementById("close-full-section").style.display ="none"
}

