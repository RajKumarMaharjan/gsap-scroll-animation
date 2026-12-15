gsap.registerPlugin(ScrollTrigger, Flip);

function initShowcaseAnimation() {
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

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".section_showcase",
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      pin: ".showcase_grid-wrapper",
    },
  });

  timeline.to(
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
    timeline.to(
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
}

function initGalleryAnimation() {
  const modal = document.querySelector(".modal");
  const modalContent = modal?.querySelector(".content");
  const modalOverlay = modal?.querySelector(".overlay");
  const closeButton = modal?.querySelector(".modal-close");
  const boxes = gsap.utils.toArray(".boxes-container .box");
  const boxesContent = gsap.utils.toArray(".box-content");
  let activeBoxIndex = null;
  let activeBox = null;

  if (!modal || !modalContent || !modalOverlay || !closeButton) return;

  function closeActiveBox() {
    if (activeBoxIndex === null || !activeBox) return;

    const box = activeBox;
    const state = Flip.getState(box);
    boxes[activeBoxIndex].appendChild(box);
    activeBoxIndex = null;
    activeBox = null;

    gsap.to([modal, modalOverlay], {
      autoAlpha: 0,
      ease: "power1.inOut",
      duration: 0.35,
    });
    gsap.set(box, { zIndex: 1002 });
    Flip.from(state, {
      duration: 0.7,
      ease: "power1.inOut",
      absolute: true,
      onComplete: () => gsap.set(box, { zIndex: "auto" }),
    });
  }

  closeButton.addEventListener("click", closeActiveBox);
  modalOverlay.addEventListener("click", closeActiveBox);

  boxesContent.forEach((box, index) => {
    box.addEventListener("click", () => {
      if (activeBoxIndex !== null) {
        return;
      }

      const state = Flip.getState(box);
      modalContent.appendChild(box);
      activeBoxIndex = index;
      activeBox = box;
      gsap.set(modal, { autoAlpha: 1 });
      Flip.from(state, {
        duration: 0.7,
        ease: "power1.inOut",
      });
      gsap.to(modalOverlay, { autoAlpha: 0.65, duration: 0.35 });
    });
  });
}

initShowcaseAnimation();
initGalleryAnimation();
