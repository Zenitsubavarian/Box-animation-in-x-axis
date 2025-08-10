const rect = document.querySelector("#rect");

window.addEventListener("mousemove", function (dets) {
    // Map mouse X to left position
    const xval = gsap.utils.mapRange(
        0,
        window.innerWidth,
        100 + rect.getBoundingClientRect().width/2,
        window.innerWidth - (200 + rect.getBoundingClientRect().width/2),
        dets.clientX
    );

    gsap.to(rect, {
        left: xval + "px",
        ease: "power3.out"
    });
});
