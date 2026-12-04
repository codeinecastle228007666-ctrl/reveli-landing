(function () {
  var doc = document;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* бегущая строка: дублируем текст, чтобы петля была без разрыва */
  var mq = doc.getElementById('mq');
  if (mq) mq.innerHTML += mq.innerHTML;

  /* появление секций при прокрутке */
  var revealItems = doc.querySelectorAll('.rv, #line');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('on');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('on'); });
  }

  /* без JS контент виден, с JS — только после инициализации */
  doc.documentElement.classList.remove('no-js');
  doc.body.classList.add('on');

  /* счётчики в блоке «Прогресс» */
  var counters = doc.querySelectorAll('[data-n]');
  if ('IntersectionObserver' in window && counters.length) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        var el = entry.target;
        var target = Number(el.dataset.n) || 0;
        if (reduced.matches) {
          el.textContent = target;
          return;
        }
        var step = 0;
        var timer = setInterval(function () {
          step += 1;
          el.textContent = Math.round(target * step / 30);
          if (step >= 30) clearInterval(timer);
        }, 40);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* полоса прокрутки, тень шапки, параллакс блобов */
  var bar = doc.getElementById('bar');
  var nav = doc.getElementById('nav');
  var blobs = doc.querySelectorAll('.blob');
  var last = 0;

  function onScroll() {
    var y = window.scrollY;
    var max = doc.documentElement.scrollHeight - window.innerHeight;

    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('s', y > 20);
    blobs.forEach(function (blob) {
      blob.style.transform = 'translateY(' + y * Number(blob.dataset.sp || 0) + 'px)';
    });

    if (Math.abs(y - last) > 380) {
      last = y;
      petal();
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function petal() {
    if (reduced.matches) return;
    var petal = doc.createElement('div');
    petal.className = 'petal';
    petal.textContent = ['🌸', '✦', '♡'][Math.floor(Math.random() * 3)];
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.setProperty('--x', Math.random() * 160 - 80 + 'px');
    petal.style.animationDuration = 5 + Math.random() * 4 + 's';
    petal.style.color = '#e8407a';
    doc.body.appendChild(petal);
    setTimeout(function () { petal.remove(); }, 9500);
  }

  /* наклон макета телефона — только там, где есть мышь */
  var phone = doc.getElementById('phone');
  var hero = doc.querySelector('.hero');
  if (phone && hero && matchMedia('(hover: hover)').matches && !reduced.matches) {
    hero.addEventListener('mousemove', function (event) {
      var rect = phone.getBoundingClientRect();
      var x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      var y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      phone.style.transform =
        'perspective(800px) rotateY(' + x * 10 + 'deg) rotateX(' + -y * 10 + 'deg)';
    });

    hero.addEventListener('mouseleave', function () {
      phone.style.transform = '';
    });
  }
})();
