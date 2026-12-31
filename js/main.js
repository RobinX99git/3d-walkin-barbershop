gsap.registerPlugin(ScrollTrigger);

// Walk-in scenes: background parallax + panel reveal per scene
gsap.utils.toArray(".scene").forEach((scene) => {
  const bg = scene.querySelector(".bg");
  const panel = scene.querySelector(".panel");

  gsap.fromTo(
    bg,
    { yPercent: -6, scale: 1.08 },
    {
      yPercent: 6,
      scale: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    }
  );

  gsap.from(panel, {
    y: 80,
    opacity: 0,
    duration: 1,
    scrollTrigger: { trigger: scene, start: "top 65%" },
  });
});

// Fade service and barber cards in as they enter the viewport
gsap.utils.toArray(".service, .barber").forEach((el) => {
  gsap.from(el, {
    y: 45,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: { trigger: el, start: "top 92%" },
  });
});
