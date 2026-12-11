(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count-up used by the citation numbers
  window.countUp = function (el, to) {
    if (still) { el.textContent = to; return; }
    var start = null;
    requestAnimationFrame(function step(t) {
      start = start || t;
      var p = Math.min((t - start) / 1200, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    });
  };
  if (still) return;

  // Fade sections in as they scroll into view
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('reveal'); io.observe(el);
    });
  }

  // Typewriter line
  var type = document.getElementById('typed');
  if (type) {
    var words = type.dataset.words.split('|'), w = 0, n = words[0].length, dir = -1;
    var tick = function () {
      n += dir;
      type.textContent = words[w].slice(0, n);
      var wait = dir > 0 ? 65 : 35;
      if (n === words[w].length) { dir = -1; wait = 1800; }
      else if (n === 0) { dir = 1; w = (w + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1800);
  }

  // Light that follows the pointer on cards
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - r.left + 'px');
      c.style.setProperty('--y', e.clientY - r.top + 'px');
    });
  });

  // Drifting node network behind the page
  var cv = document.getElementById('net'), g = cv && cv.getContext('2d');
  if (!g) return;
  var W, H, dots = [], mouse = { x: -999, y: -999 };
  function size() {
    var d = window.devicePixelRatio || 1;
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    var count = Math.min(70, Math.round(W * H / 17000));
    dots = [];
    for (var i = 0; i < count; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
  }
  function line(a, b, max) {
    var dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist < max) { g.globalAlpha = (1 - dist / max) * .35; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    g.fillStyle = g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    dots.forEach(function (p, i) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      g.globalAlpha = .45; g.beginPath(); g.arc(p.x, p.y, 1.8, 0, 7); g.fill();
      for (var j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
      line(p, mouse, 170);
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', size);
  addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  size(); draw();
})();
