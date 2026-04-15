(() => {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // ========== CUSTOM CURSOR ==========
  if (isFinePointer) {
    document.body.classList.add('cursor-active');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();

    document.querySelectorAll('a, button, .service-card, input, textarea, select').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }

  // ========== PARALLAX BLOBS ==========
  const blobs = document.querySelectorAll('.blob');
  if (blobs.length) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      blobs.forEach((blob, i) => {
        const depth = (i + 1) * 15;
        blob.style.translate = `${-x * depth}px ${-y * depth}px`;
      });
    }, { passive: true });
  }

  // ========== MAGNETIC BUTTONS ==========
  document.querySelectorAll('.btn--primary, .service-card').forEach(el => {
    const strength = el.classList.contains('service-card') ? 10 : 18;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${relX / rect.width * strength}px, ${relY / rect.height * strength}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

  // ========== SCROLL-BASED GRADIENT SHIFT ==========
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        document.body.style.backgroundPosition = `0 ${y * 0.15}px`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ========== TILT EFFECT ON HERO CORE ==========
  const core = document.querySelector('.hero__core');
  if (core && isFinePointer) {
    const visual = document.querySelector('.hero__visual');
    visual?.addEventListener('mousemove', (e) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      core.style.transform = `perspective(600px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    });
    visual?.addEventListener('mouseleave', () => {
      core.style.transform = '';
    });
  }
})();
