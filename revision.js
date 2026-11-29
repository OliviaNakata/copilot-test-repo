gsap.registerPlugin(ScrollTrigger);

/*gsap.to(".description",{
    trigger:".newjeans",
    start: "bottom bottom",
    end:"bottom bottom",
    scrub: 1,
    pin: true,
    markers: true,
});*/

gsap.defaults({ease: "none", duration: 9});



ScrollTrigger.create({
    trigger: ".newjeans",
    start: "bottom bottom",
    endTrigger: ".description",
    end: "bottom bottom",
    scrub: true,
    pin: true
})