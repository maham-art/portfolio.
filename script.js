 document.addEventListener("DOMContentLoaded", () => {
      
      /* ==========================================
         STREAMING_CHUNK: Instantiating Loader Screen actions...
         ========================================== */
      const loader = document.getElementById("loader");
      const loaderBar = document.getElementById("loader-bar");
      let currentProgress = 0;

      const progressInterval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 20) + 10;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(progressInterval);
          setTimeout(() => {
            loader.classList.add("fade-out");
            // Start code editor typing animation once loaded
            startTypingEffect();
          }, 400);
        }
        loaderBar.style.width = currentProgress + "%";
      }, 80);


      /* ==========================================
         STREAMING_CHUNK: Handling Sticky header adjustments on scroll...
         ========================================== */
      const header = document.getElementById("header");
      const navLinks = document.querySelectorAll(".nav-link");
      const sections = document.querySelectorAll("section");

      window.addEventListener("scroll", () => {
        // Sticky transition
        if (window.scrollY > 50) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }

        // Active highlighted nav link tracking
        let currentSectionId = "hero";
        sections.forEach((section) => {
          const sectionTop = section.offsetTop - 120;
          if (window.scrollY >= sectionTop) {
            currentSectionId = section.getAttribute("id");
          }
        });

        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("data-sec") === currentSectionId) {
            link.classList.add("active");
          }
        });
      });


      /* ==========================================
         STREAMING_CHUNK: Controlling mobile responsive menu states...
         ========================================== */
      const menuToggle = document.getElementById("menu-toggle");
      const navLinksMenu = document.getElementById("nav-links");

      menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("open");
        navLinksMenu.classList.toggle("active");
      });

      // Close menu when links are clicked
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.classList.remove("open");
          navLinksMenu.classList.remove("active");
        });
      });


      /* ==========================================
         STREAMING_CHUNK: Initializing interactive background canvas particles...
         ========================================== */
      const canvas = document.getElementById("canvas-interactive");
      const ctx = canvas.getContext("2d");

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      const particles = [];
      const mouse = { x: null, y: null, radius: 150 };

      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.size = Math.random() * 2 + 1;
          this.baseX = this.x;
          this.baseY = this.y;
          this.density = Math.random() * 30 + 10;
          this.color = Math.random() > 0.5 ? "rgba(217, 119, 6, 0.25)" : "rgba(79, 70, 229, 0.25)";
        }

        update() {
          if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
              let forceDirectionX = dx / distance;
              let forceDirectionY = dy / distance;
              let maxDistance = mouse.radius;
              let force = (maxDistance - distance) / maxDistance;
              let directionX = forceDirectionX * force * this.density;
              let directionY = forceDirectionY * force * this.density;
              
              this.x -= directionX;
              this.y -= directionY;
            } else {
              if (this.x !== this.baseX) {
                let dx = this.x - this.baseX;
                this.x -= dx / 10;
              }
              if (this.y !== this.baseY) {
                let dy = this.y - this.baseY;
                this.y -= dy / 10;
              }
            }
          }
        }

        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
        }
      }

      function initParticles() {
        particles.length = 0;
        const totalParticles = Math.floor((width * height) / 9000);
        for (let i = 0; i < totalParticles; i++) {
          particles.push(new Particle());
        }
      }

      function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((p) => {
          p.update();
          p.draw();
        });
        requestAnimationFrame(animateParticles);
      }

      window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });

      window.addEventListener("mouseout", () => {
        mouse.x = null;
        mouse.y = null;
      });

      window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
      });

      initParticles();
      animateParticles();


      /* ==========================================
         STREAMING_CHUNK: Running code-editor typing simulations...
         ========================================== */
      const typingContainer = document.getElementById("typing-editor-body");
      const jsxCodeString = `const Developer = () => {
  const [skills, setSkills] = useState([
    "React", "TypeScript", "Tailwind"
  ]);

  return (
    <Portfolio 
      specialization="Premium UX"
      status="Open to Build"
      metrics={{ speed: "99%", fluidity: "100%" }}
    />
  );
};

export default Developer;`;

      function startTypingEffect() {
        let i = 0;
        typingContainer.innerHTML = "";
        
        function typeChar() {
          if (i < jsxCodeString.length) {
            const char = jsxCodeString.charAt(i);
            
            // Format line breaks, syntax keywords to color
            if (char === "\n") {
              typingContainer.innerHTML += "<br/>";
            } else if (char === " ") {
              typingContainer.innerHTML += "&nbsp;";
            } else {
              typingContainer.innerHTML += char;
            }
            
            i++;
            setTimeout(typeChar, 10);
          } else {
            // Re-apply nice styling tags over basic letters once completed
            formatSyntaxHighlighting();
          }
        }
        typeChar();
      }

      function formatSyntaxHighlighting() {
        let text = typingContainer.innerHTML;
        
        // // Match JS syntax
        // text = text.replace(/(const|export|default|return|import|from)/g, '<span class="keyword">$1</span>');
        // text = text.replace(/(Developer|Portfolio|useState)/g, '<span class="component">$1</span>');
        // text = text.replace(/(skills|specialization|status|metrics|speed|fluidity)/g, '<span class="prop">$1</span>');
        // text = text.replace(/(".*?")/g, '<span class="string">$1</span>');
        // text = text.replace(/([{}&lt;&gt;()\[\]])/g, '<span class="bracket">$1</span>');

        typingContainer.innerHTML = text;
      }


      /* ==========================================
         STREAMING_CHUNK: Creating Scroll Intersection observers...
         ========================================== */
      const elementsToReveal = document.querySelectorAll(".reveal-element, .reveal-left, .reveal-right");

      const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
      };

      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            
            // Trigger customized sub-animations like Skill Bars
            if (entry.target.classList.contains("skill-category-card")) {
              const skillBars = entry.target.querySelectorAll(".skill-bar-inner");
              skillBars.forEach((bar) => {
                const targetPercentage = bar.getAttribute("data-percentage");
                bar.style.width = targetPercentage;
              });
            }

            // Trigger Stat Counters once visible
            if (entry.target.querySelector(".stat-number")) {
              const stats = entry.target.querySelectorAll(".stat-number");
              stats.forEach(animateCounter);
            }

            // Trigger Achievements Counters once visible
            if (entry.target.classList.contains("achievement-card")) {
              const counter = entry.target.querySelector(".achievement-number");
              animateCounter(counter);
            }

            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      elementsToReveal.forEach((el) => {
        revealObserver.observe(el);
      });

      // Simple unified clean counter animation
      function animateCounter(counter) {
        if (!counter || counter.classList.contains("counted")) return;
        counter.classList.add("counted");

        const target = parseInt(counter.getAttribute("data-target"));
        let current = 0;
        const speed = target > 100 ? 20 : 50; // balance velocity based on size

        const updateCounter = () => {
          const increment = Math.ceil(target / speed);
          if (current < target) {
            current += increment;
            if (current > target) current = target;
            counter.innerText = current + (target === 98 ? "%" : "+");
            setTimeout(updateCounter, 30);
          } else {
            counter.innerText = target + (target === 98 ? "%" : "+");
          }
        };
        updateCounter();
      }


      /* ==========================================
         STREAMING_CHUNK: Binding 3D project perspective hover events...
         ========================================== */
      const projectCards = document.querySelectorAll(".project-card");

      projectCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          const rotateX = (centerY - y) / 10;
          const rotateY = (x - centerX) / 10;

          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
      });


      /* ==========================================
         STREAMING_CHUNK: Simulating subtle parallax depth on hero console...
         ========================================== */
      const editorWindow = document.getElementById("editor-window");
      const editorWrapper = document.getElementById("editor-wrapper");

      editorWrapper.addEventListener("mousemove", (e) => {
        const rect = editorWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 25;
        const rotateY = (x - centerX) / 25;

        editorWindow.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      editorWrapper.addEventListener("mouseleave", () => {
        editorWindow.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      });


      /* ==========================================
         STREAMING_CHUNK: Handling tactile click ripple triggers...
         ========================================== */
      const rippleButtons = document.querySelectorAll(".btn-ripple");

      rippleButtons.forEach((btn) => {
        btn.addEventListener("click", function(e) {
          const x = e.clientX - e.target.getBoundingClientRect().left;
          const y = e.clientY - e.target.getBoundingClientRect().top;

          const ripple = document.createElement("span");
          ripple.classList.add("ripple");
          ripple.style.left = `${x}px`;
          ripple.style.top = `${y}px`;

          this.appendChild(ripple);

          setTimeout(() => {
            ripple.remove();
          }, 600);
        });
      });


      /* ==========================================
         STREAMING_CHUNK: Executing secure form submission validation checks...
         ========================================== */
      const contactForm = document.getElementById("portfolio-contact-form");
      const successCard = document.getElementById("form-success-card");
      const successCloseBtn = document.getElementById("success-close-btn");

      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Fields validation references
        const nameField = document.getElementById("form-name");
        const emailField = document.getElementById("form-email");
        const subjectField = document.getElementById("form-subject");
        const messageField = document.getElementById("form-message");

        let hasError = false;

        // Reset errors
        document.querySelectorAll(".error-msg").forEach((err) => err.style.display = "none");
        document.querySelectorAll(".form-control").forEach((input) => input.style.borderColor = "var(--border-color)");

        if (!nameField.value.trim()) {
          document.getElementById("error-name").style.display = "block";
          nameField.style.borderColor = "#EF4444";
          hasError = true;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
          document.getElementById("error-email").style.display = "block";
          emailField.style.borderColor = "#EF4444";
          hasError = true;
        }

        if (!subjectField.value.trim()) {
          document.getElementById("error-subject").style.display = "block";
          subjectField.style.borderColor = "#EF4444";
          hasError = true;
        }

        if (!messageField.value.trim()) {
          document.getElementById("error-message").style.display = "block";
          messageField.style.borderColor = "#EF4444";
          hasError = true;
        }

        if (!hasError) {
          // Success State activated
          successCard.classList.add("active");
          contactForm.reset();
        }


      });

      successCloseBtn.addEventListener("click", () => {
        successCard.classList.remove("active");
      });


      /* ==========================================
         STREAMING_CHUNK: Tracking scroll position to toggle Back To Top...
         ========================================== */
      const backToTopBtn = document.getElementById("back-to-top");

      window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add("show");
        } else {
          backToTopBtn.classList.remove("show");
        }
      });

      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });

    });