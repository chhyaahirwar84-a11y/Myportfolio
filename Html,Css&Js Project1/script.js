// lenis code

const lenis = new Lenis({
    duration: 2,
    smoothWheel: true,
    smoothTouch: false,
    wheelMultiplier: 1,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);


// gsap code
gsap.registerPlugin(ScrollTrigger);

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

gsap.registerPlugin(ScrollTrigger);

// Master Timeline
const tl = gsap.timeline();

// mousemove 


function circlechaptakaro() {

    let xscale = 1;
    let yscale = 1;

    let xprev = 0;
    let yprev = 0;

    window.addEventListener("mousemove", function (dets) {
        xscale = gsap.utils.clamp(.8, 1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(.8, 1.2, dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;
    });

    circlechaptakaro();
}

function circleMouseFollow() {
    window.addEventListener("mousemove", function (dets) {
        document.querySelector("#minicircle").
            style.transform = `translate(${dets.clientX}px,${dets.clientY}px)`;
    });

}
circleMouseFollow();

// photohover

document.querySelectorAll(".element").forEach(function (element) {
    let rotate = 0;
    let imagediff = 0;

    element.addEventListener("mousemove", function (details) {
        let diff = details.clientY - element.getBoundingClientRect();

        imagediff = details.clientX - rotate;
        rotate = details.clientX;
        gsap.to(element.querySelector("img"), {
            opacity: 1,
            ease: Power3,
            top: diff,
            left: details.clientX,
            rotate:  gsap.utils.clamp(-20 ,20 ,imagediff * 0.6),
        });
    });
});








document.querySelectorAll(".element").forEach(function (element) {
    let rotate = 0;
    let imagediff = 0;

    element.addEventListener("mouseleave", function (details) {
        let diff = details.clientY - element.getBoundingClientRect();

        imagediff = details.clientX - rotate;
        rotate = details.clientX;
        gsap.to(element.querySelector("img"), {
            opacity: 0,
            ease: Power3,
           duration: 0.5,
        });
    });
});





























// animation

tl.from("#nav", {
    y: -80,
    opacity: 0,
    duration: 0.8
})

    .from("#firsth1", {
        y: -150,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    })

    .from("#secondh1", {
        y: 150,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.7")

    .from(".blocktext h5", {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, "-=0.4")

    .from("#smallheading h5", {
        x: 80,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6
    }, "-=0.3")

    .from("#herofooter a", {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6
    }, "-=0.3");