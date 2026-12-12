document.addEventListener("DOMContentLoaded", function () {

  // 1. Add entrance animation to cards
  const cards = document.querySelectorAll(
    ".panel, .stat, .adv-card"
  );

  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.07}s`;
    card.classList.add("ui-animated");
  });

  // 2. Button ripple effect
  document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (event) {

      const ripple = document.createElement("span");

      const rect = button.getBoundingClientRect();

      const size = Math.max(rect.width, rect.height);

      ripple.style.cssText = `
        position:absolute;
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        background:rgba(255,255,255,.4);
        transform:scale(0);
        animation:rippleEffect .55s ease-out;
        pointer-events:none;
        left:${event.clientX - rect.left - size/2}px;
        top:${event.clientY - rect.top - size/2}px;
      `;

      if (getComputedStyle(button).position === "static") {
        button.style.position = "relative";
      }

      button.style.overflow = "hidden";
      button.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);

    });

  });

  // 3. Add ripple animation
  const animationStyle = document.createElement("style");

  animationStyle.textContent = `
    @keyframes rippleEffect {
      to {
        transform:scale(2.5);
        opacity:0;
      }
    }

    .ui-animated {
      animation: fadeUp .5s ease both;
    }
  `;

  document.head.appendChild(animationStyle);

  // 4. Smooth question transition
  const questionElements = [
    document.getElementById("question"),
    document.getElementById("advQuestion")
  ].filter(Boolean);

  questionElements.forEach(element => {

    const observer = new MutationObserver(() => {

      element.animate([
        {
          opacity: 0,
          transform: "translateY(10px)"
        },
        {
          opacity: 1,
          transform: "translateY(0)"
        }
      ], {
        duration: 350,
        easing: "ease-out"
      });

    });

    observer.observe(element, {
      childList: true,
      characterData: true,
      subtree: true
    });

  });

  // 5. Automatically focus answer input
  document.querySelectorAll(
    "#answer, #advCategory, #advExam"
  ).forEach(input => {

    input.addEventListener("change", function () {

      if (input.id === "advExam" ||
          input.id === "advCategory") {

        document.getElementById("advQuestion")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

      }

    });

  });

  // 6. Scroll to question when generating a new question
  document.querySelectorAll(
    'button[onclick="newQuestion()"], ' +
    'button[onclick="advGenerate()"]'
  ).forEach(button => {

    button.addEventListener("click", function () {

      setTimeout(() => {

        const target = button.closest(".panel, .adv-card");

        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
          });
        }

      }, 100);

    });

  });

  // 7. Add smooth scrolling to page
  document.documentElement.style.scrollBehavior = "smooth";

  console.log("Aptitude Practice Lab UI enhancements loaded!");

});



/* ==========================================
   CUTE STUDY PETS - MOCHI & BUN BUN 🐾
   Add to the bottom of script.js
========================================== */

document.addEventListener("DOMContentLoaded", function () {

  // Create the pet area
  const stage = document.createElement("div");
  stage.className = "pet-stage";
  stage.setAttribute("aria-live", "polite");
  stage.setAttribute("aria-label", "Your study companions");

  document.body.appendChild(stage);

  // Pet characters and their messages
  const pets = {
    mistake: [
      {
        face: "🐱",
        name: "Mochi",
        messages: [
          "Oopsie! Try again! 🥺",
          "Meowww! You can do it! 💗",
          "Don't give up, bestie! 🐾",
          "A tiny mistake! Let's fix it! 🌷",
          "Purr-lease check your calculation! 😹"
        ]
      },
      {
        face: "🐶",
        name: "Cookie",
        messages: [
          "Woof! What happened? 😭",
          "Come on! One more try! 💕",
          "You are smarter than this! 🐶",
          "No worries! Keep going! 🌸",
          "Let's chase that correct answer! 🐾"
        ]
      },
      {
        face: "🐰",
        name: "Bun Bun",
        messages: [
          "Aww! Don't be sad! 🥹",
          "Hop hop! Try once more! 🐰",
          "Mistakes make you stronger! 💖",
          "I believe in you! 🌼"
        ]
      }
    ],

    success: [
      {
        face: "🐱",
        name: "Mochi",
        messages: [
          "MEOW! You got it right! 🎉",
          "My genius human! 💗",
          "Purr-fect answer! ✨"
        ]
      },
      {
        face: "🐶",
        name: "Cookie",
        messages: [
          "WOOF WOOF! Amazing! 🥳",
          "That's my champion! 🏆",
          "You deserve a treat! 🍪"
        ]
      },
      {
        face: "🐰",
        name: "Bun Bun",
        messages: [
          "Yayyy! Hop hop! 🐰",
          "You are doing amazing! 💕",
          "Smart bunny approves! 🌷"
        ]
      }
    ]
  };

  let lastReaction = 0;
  let petTimer;

  function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  function showPet(type) {

    // Prevent repeated animations for the same mistake
    const now = Date.now();

    if (now - lastReaction < 1200) return;

    lastReaction = now;

    clearTimeout(petTimer);
    stage.innerHTML = "";

    const pet = randomItem(pets[type]);
    const message = randomItem(pet.messages);

    const character = document.createElement("div");
    character.className = "pet-character";

    if (type === "mistake") {
      character.classList.add("running");
    } else {
      character.classList.add("happy");
    }

    const bubble = document.createElement("div");
    bubble.className = "pet-bubble";
    bubble.textContent = message;

    const face = document.createElement("span");
    face.className = "pet-face";
    face.textContent = pet.face;

    character.appendChild(face);
    character.appendChild(bubble);
    stage.appendChild(character);

    petTimer = setTimeout(() => {
      character.style.opacity = "0";
      character.style.transition = "opacity .5s ease";

      setTimeout(() => {
        if (character.parentNode) character.remove();
      }, 550);

    }, 4200);
  }

  // Detect feedback in the original quiz
  function observeFeedback(id) {

    const element = document.getElementById(id);

    if (!element) return;

    const observer = new MutationObserver(() => {

      if (element.style.display === "none") return;

      const text = element.textContent.toLowerCase();

      if (
        text.includes("incorrect") ||
        text.includes("wrong answer") ||
        text.includes("❌")
      ) {
        showPet("mistake");
      }

      else if (
        text.includes("correct answer") ||
        text.includes("excellent work") ||
        text.includes("🎉")
      ) {
        showPet("success");
      }

    });

    observer.observe(element, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  // Watch both question systems
  observeFeedback("result");
  observeFeedback("advFeedback");

  console.log("🐾 Mochi, Cookie and Bun Bun are ready!");
});


/* ===== 3D ROAMING PETS ===== */
(async function start3DPets() {
  try {
    const THREE = await import(
      "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );

    if (document.getElementById("pet3d-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "pet3d-canvas";
    document.body.appendChild(canvas);

    const bubble = document.createElement("div");
    bubble.id = "pet3d-bubble";
    document.body.appendChild(bubble);

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -window.innerWidth / 2,
      window.innerWidth / 2,
      window.innerHeight / 2,
      -window.innerHeight / 2,
      0.1,
      100
    );
    camera.position.z = 500;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    scene.add(new THREE.AmbientLight(0xffffff, 2.2));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(-150, 250, 300);
    scene.add(keyLight);

    const pinkLight = new THREE.PointLight(0xff91bd, 1000, 900);
    pinkLight.position.set(200, -100, 250);
    scene.add(pinkLight);

    function material(color, roughness = 0.28) {
      return new THREE.MeshPhysicalMaterial({
        color,
        roughness,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.12
      });
    }

    const sphere = new THREE.SphereGeometry(1, 24, 18);

    function ball(parent, color, position, scale, rotation = [0,0,0]) {
      const mesh = new THREE.Mesh(sphere, material(color));
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.rotation.set(...rotation);
      parent.add(mesh);
      return mesh;
    }

    function makePet(type, colors) {
      const root = new THREE.Group();
      const body = new THREE.Group();
      root.add(body);

      const fur = colors.fur;
      const inner = colors.inner;
      const dark = "#321522";

      // Body and head
      ball(body, fur, [0, 0, 0], [36, 25, 23]);
      ball(body, fur, [0, 30, 8], [27, 27, 25]);

      // Muzzle and nose
      ball(body, "#fff0e7", [0, 20, 30], [12, 9, 8]);
      ball(body, "#542033", [0, 24, 38], [4, 3, 3]);

      // Eyes
      ball(body, dark, [-10, 35, 29], [3.2, 4.2, 2.5]);
      ball(body, dark, [10, 35, 29], [3.2, 4.2, 2.5]);
      ball(body, "#ffffff", [-11, 37, 31], [1, 1.3, 1]);
      ball(body, "#ffffff", [9, 37, 31], [1, 1.3, 1]);

      // Ears
      if (type === "bunny") {
        const ear1 = ball(body, fur, [-12, 60, 5], [8, 23, 7], [0,0,-0.18]);
        const ear2 = ball(body, fur, [12, 60, 5], [8, 23, 7], [0,0,0.18]);
        ball(body, inner, [-12, 61, 11], [4, 16, 2]);
        ball(body, inner, [12, 61, 11], [4, 16, 2]);
      } else {
        ball(body, fur, [-17, 51, 5], [10, 14, 8], [0,0,-0.35]);
        ball(body, fur, [17, 51, 5], [10, 14, 8], [0,0,0.35]);
        ball(body, inner, [-17, 52, 12], [5, 8, 2]);
        ball(body, inner, [17, 52, 12], [5, 8, 2]);
      }

      // Legs
      const legs = [];
      for (const x of [-21, 21]) {
        for (const y of [-1, 1]) {
          const leg = ball(body, fur, [x, -22, y * 10], [8, 15, 8]);
          legs.push(leg);
        }
      }

      // Tail
      const tail = new THREE.Group();
      tail.position.set(0, -3, -22);
      body.add(tail);
      ball(tail, fur, [0, -13, -7], [7, 16, 7], [0,0,-0.5]);
      ball(tail, fur, [0, -25, -12], [6, 8, 6]);

      // Soft floating shadow
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(37, 32),
        new THREE.MeshBasicMaterial({
          color: 0x16040d,
          transparent: true,
          opacity: 0.22,
          depthWrite: false
        })
      );
      shadow.position.set(0, -43, -40);
      root.add(shadow);

      scene.add(root);

      return { root, body, legs, tail, shadow, type };
    }

    const pets = [
      makePet("cat", {
        fur: "#f4b6a4",
        inner: "#e77c9b"
      }),
      makePet("dog", {
        fur: "#d8a16c",
        inner: "#f1b3ae"
      }),
      makePet("bunny", {
        fur: "#f3e5ed",
        inner: "#e99bb7"
      })
    ];

    const messages = {
      wrong: [
        "Oopsie! Try again, little genius! 🐾",
        "No worries! Even smart pets make mistakes! 🐶",
        "Let's try once more! You can do it! 💗"
      ],
      right: [
        "Yayyy! That's correct! 🎉",
        "Amazing work! High-five! 🐾",
        "You're a superstar! 🌟"
      ]
    };

    let bubbleTimer;
    function showPetMessage(type) {
      const list = messages[type];
      bubble.textContent = list[Math.floor(Math.random() * list.length)];
      bubble.classList.add("show");

      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => {
        bubble.classList.remove("show");
      }, 2300);
    }

    let mood = "normal";
    let moodUntil = 0;

    function react(type) {
      mood = type;
      moodUntil = performance.now() + 1800;
      showPetMessage(type);
    }

    // Watch both quiz result areas
    function watchResult(id) {
      const target = document.getElementById(id);
      if (!target) return;

      let previous = "";
      new MutationObserver(() => {
        const text = target.textContent.trim();
        if (!text || text === previous) return;
        previous = text;

        if (/incorrect|wrong answer|❌/i.test(text)) {
          react("wrong");
        } else if (/correct answer|excellent work|🎉/i.test(text)) {
          react("right");
        }
      }).observe(target, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    watchResult("result");
    watchResult("advFeedback");

    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;

      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    window.addEventListener("resize", resize);

    // Roaming movement
    pets.forEach((pet, index) => {
      pet.x = (index - 1) * 130;
      pet.y = -height / 2 + 125 + index * 28;
      pet.speed = 0.65 + index * 0.18;
      pet.direction = index % 2 ? -1 : 1;
      pet.phase = index * 2;
      pet.nextTurn = 0;
    });

    let previousTime = 0;

    function animate(time) {
      requestAnimationFrame(animate);

      const dt = Math.min((time - previousTime) / 16.67 || 1, 2);
      previousTime = time;

      const now = performance.now();
      if (now > moodUntil) mood = "normal";

      pets.forEach((pet, index) => {
        pet.phase += 0.09 * dt;

        const running = mood === "wrong";
        const jumping = mood === "right";

        pet.x += pet.direction * pet.speed * (running ? 3.4 : 1) * dt;

        // Change direction and wander to different heights
        if (now > pet.nextTurn || pet.x > width / 2 - 65 || pet.x < -width / 2 + 65) {
          if (Math.random() > 0.35) pet.direction *= -1;
          pet.y = -height / 2 + 90 + Math.random() * Math.min(210, height * 0.28);
          pet.nextTurn = now + 1800 + Math.random() * 2800;
        }

        const bounce = Math.abs(Math.sin(pet.phase * 2.5)) * (running ? 18 : 5);
        const jump = jumping ? Math.abs(Math.sin(pet.phase * 2)) * 48 : 0;

        pet.root.position.set(
          pet.x,
          pet.y + bounce + jump,
          index * 4
        );

        // Face the direction of travel
        pet.root.rotation.y = pet.direction < 0 ? Math.PI : 0;
        pet.root.rotation.z = Math.sin(pet.phase) * 0.07;

        // Leg movement
        pet.legs.forEach((leg, legIndex) => {
          leg.rotation.z = Math.sin(pet.phase * 3 + legIndex * Math.PI) *
            (running ? 0.75 : 0.25);
        });

        // Wag the tail
        pet.tail.rotation.y = Math.sin(pet.phase * 3) * 0.5;
        pet.tail.rotation.x = Math.sin(pet.phase * 2) * 0.2;

        pet.body.rotation.z = Math.sin(pet.phase * 2) * 0.035;
      });

      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);

  } catch (error) {
    console.error("3D pets could not be loaded:", error);
  }
})();

