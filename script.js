document.getElementById("menu-button").addEventListener("click", function () {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

function homePageAnimation() {
  gsap.to(".slidesm", {
    scale: 5,
  });
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".home",
      start: "top top",
      end: "bottom bottom",
      // markers: true,

      scrub: 2,
    },
  });
  tl.to(
    ".vdodiv",
    {
      "--clip": "0%",
      ease: Power2.easeOut,
    },
    "a"
  );
  tl.to(
    ".slidesm",
    {
      scale: 1,
      ease: Power2.easeOut,
    },
    "a"
  );
  tl.to(
    ".lft",
    {
      xPercent: -10,
      stagger: 0.03,
      ease: Power4,
    },
    "b"
  );
  tl.to(
    ".rgt",
    {
      xPercent: 10,
      stagger: 0.03,
      ease: Power4,
    },
    "b"
  );
}

function realPageAnimation() {
  gsap.to(".slide", {
    scrollTrigger: {
      trigger: ".real",
      start: "top top",
      end: "bottom bottom",
      // markers: true,
      scrub: 1,
    },
    xPercent: -200,
    ease: Power4,
  });
}

// function teamAnimation() {
//   document.querySelectorAll(".listItem").forEach(function (el) {
//     el.addEventListener("mousemove", function (dets) {
//       gsap.to(this.querySelector(".picture"), {
//         opacity: 1,
//         x: gsap.utils.mapRange(0, window.innerWidth, -200, 200, dets.clientX),
//         ease: Power4,
//         duration: 0.5,
//       });
//     });

//     el.addEventListener("mouseenter", function () {
//       gsap.to(this.querySelector(".bluelayer"), {
//         height: "100%",
//         ease: Power4,
//         duration: 0.5,
//       });
//     });

//     el.addEventListener("mouseleave", function (dets) {
//       gsap.to(this.querySelector(".picture"), {
//         opacity: 0,
//         ease: Power4,
//         duration: 0.5,
//       });
//       gsap.to(this.querySelector(".bluelayer"), {
//         height: "0%",
//         ease: Power4,
//         duration: 0.5,
//       });
//     });
//   });
// }

function teamAnimation() {
  document.querySelectorAll(".listItem").forEach(function (el) {
    el.addEventListener("mousemove", function (dets) {
      if (window.innerWidth > 640) {
        gsap.to(this.querySelector(".picture"), {
          opacity: 1,
          x: gsap.utils.mapRange(0, window.innerWidth, -200, 200, dets.clientX),
          ease: "power4.out",
          duration: 0.5,
        });
      }
    });

    el.addEventListener("mouseenter", function () {
      gsap.to(this.querySelector(".bluelayer"), {
        height: "100%",
        ease: "power4.out",
        duration: 0.5,
      });
    });

    el.addEventListener("mouseleave", function () {
      if (window.innerWidth > 640) {
        gsap.to(this.querySelector(".picture"), {
          opacity: 0,
          ease: "power4.out",
          duration: 0.5,
        });
      }
      gsap.to(this.querySelector(".bluelayer"), {
        height: "0%",
        ease: "power4.out",
        duration: 0.5,
      });
    });
  });
}

function paraAnimation() {
  var clutter = "";
  const txtParaElement = document.querySelector(".txtPara"); // Select the first element

  if (txtParaElement) {
    txtParaElement.textContent.split("").forEach(function (e) {
      if (e === " ") {
        clutter += `<span>&nbsp;</span>`;
      } else {
        clutter += `<span>${e}</span>`;
      }
    });

    txtParaElement.innerHTML = clutter;

    gsap.set(".txtPara span", { opacity: 0.1, color: "black" }); // Set initial color to black
    gsap.to(".txtPara span", {
      scrollTrigger: {
        trigger: ".paralft",
        // markers: true,
        start: "top 50%",
        end: "bottom 80%",
        scrub: 0.2,
      },
      opacity: 1,
      color: "blue",
      stagger: 0.03,
      ease: "power4.out",
      duration: 1.5,
    });
  } else {
    console.error("Element with class 'txtPara' not found.");
  }
}

function logoAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".footerLogo svg", {
    y: 0,
    opacity: 1,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".footerLogo",
      start: "top 80%",
      end: "bottom 20%",
      scrub: true,
    },
  });

  gsap.set(".footerLogo svg", {
    y: 100,
    opacity: 0,
  });

  gsap.to(".footerLogo svg", {
    y: 0,
    opacity: 1,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".footerLogo",
      start: "top 80%",
      end: "bottom 50%",
      // markers: true,
      scrub: 1,
    },
  });
}

function loco() {
  (function () {
    const locomotiveScroll = new LocomotiveScroll();
  })();
}

function capsulesAnimation() {
  gsap.to(".capsule:nth-child(2)", {
    scrollTrigger: {
      trigger: ".capsules",
      start: "top 70%",
      end: "botton bottom",
      // markers:true,
      scrub: 1,
    },
    y: 0,
    ease: Power4,
  });
}

function colorAnimation() {
  document.querySelectorAll(".section").forEach(function (e) {
    ScrollTrigger.create({
      trigger: e,
      start: "top 50%",
      end: "bottom 50%",
      // markers: true,
      onEnter: function () {
        document.body.setAttribute("theme", e.dataset.color);
      },
      onEnterBack: function () {
        document.body.setAttribute("theme", e.dataset.color);
      },
    });
  });
}

loco();
colorAnimation();
homePageAnimation();
realPageAnimation();
teamAnimation();
paraAnimation();
logoAnimation();
capsulesAnimation();
