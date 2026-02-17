function moveRandomEl(elm){
    elm.style.position = "absolute";
    elm.style.left = (Math.random() * 90 + 5) + "%";
    elm.style.top = (Math.random() * 90 + 5) + "%";
}

const moveRandom = document.querySelectorAll("#move-random");

moveRandom.forEach(function(el){
    // Desktop: mousemove
    el.addEventListener("mousemove", function(e){
        moveRandomEl(e.target);
    });

    // Mobile: touchstart
    el.addEventListener("touchstart", function(e){
        e.preventDefault(); // prevent default tap
        moveRandomEl(e.target);
    });

    // Mobile: click fallback
    el.addEventListener("click", function(e){
        e.preventDefault();
        moveRandomEl(e.target);
    });
});
