gsap.registerPlugin(ScrollTrigger);

const colors = [
  "#FF5733",
  "#33FF57",
  "#3357FF",
  "#F333FF",
  "#FF33A1",
  "#33FFF5",
  "#F5FF33",
  "#33F5FF",
];

const items = document.querySelectorAll(".grid_item");
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".section_showcase",
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    pin: ".showcase_grid-wrapper",
  },
});

tl.to(
  ".showcase_heading",
  {
    opacity: 0.35,
    "--gradient-start": "#00c6ff",
    "--gradient-end": "#7f00ff",
    duration: 1.7,
  },
  0,
);

items.forEach((item, index) => {
  tl.to(
    item,
    {
      x: 0,
      y: 0,
      borderRadius: "1rem",
      backgroundColor: colors[index],
      duration: 1,
    },
    index * 0.1,
  );
});
