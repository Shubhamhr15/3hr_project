document.addEventListener("DOMContentLoaded", () => {


  const heroSection = document.querySelector(".hero") || document.body;
  const cubeContainer = document.querySelector(".cubes-container, svg, canvas");
  const cubes = document.querySelectorAll(".cube, svg polygon, svg g");


  if (cubeContainer) {
    cubeContainer.style.pointerEvents = "none";
    cubeContainer.style.zIndex = "0";
  }

  cubes.forEach((cube, index) => {
    const duration = 3000 + index * 400; 
    const offset = index % 2 === 0 ? -10 : 10; 

    cube.animate(
      [
        { transform: "translateY(0px)" },
        { transform: `translateY(${offset}px)` },
        { transform: "translateY(0px)" }
      ],
      {
        duration: duration,
        iterations: Infinity,
        easing: "ease-in-out"
      }
    );
  });


  heroSection.addEventListener("mousemove", (e) => {
    const { innerWidth, innerHeight } = window;

    const xPos = (e.clientX / innerWidth) - 0.5;
    const yPos = (e.clientY / innerHeight) - 0.5;

    cubes.forEach((cube, index) => {

      const depth = (index + 1) * 12;
      const moveX = xPos * depth;
      const moveY = yPos * depth;

      cube.style.transition = "transform 0.15s ease-out";
      cube.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  heroSection.addEventListener("mouseleave", () => {
    cubes.forEach((cube) => {
      cube.style.transition = "transform 0.5s ease-out";
      cube.style.transform = "translate(0px, 0px)";
    });
  });
});