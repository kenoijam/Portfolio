/* ========================================
   PLAY.JS — desk, toys, garden
   No libraries needed. Load before interactions.js
   ======================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js-play');

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/i, '') || 'index';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var rand = function (list) { return list[Math.floor(Math.random() * list.length)]; };

  // Same order as the grid on artsandmedia.html
  var PROJECTS = [
    ['SOA1', 'State of', 'Affairs', 'Storywriter, director, editor'],
    ['SOA2', 'State of Affairs', 'Promotion', 'Graphic designer, video editor'],
    ['COOLDOWN', 'Cooldown', 'Podcast', 'Graphic designer, video editor'],
    ['SUAW', 'SU Awarding', '2025', 'Head of the creative team'],
    ['SUWOW', 'SUWOW', '2025', 'Graphic designer'],
    ['FETO', 'FETO', '2024', 'Graphic designer'],
    ['EDUQUIP', 'Eduquip', 'Internship', 'Graphic designer'],
    ['UNI', 'University', 'Class Assignments', 'Graphic designer'],
    ['CACTUS', 'Cactus', 'Community', 'Graphic designer'],
    ['JB3', 'JB3', 'Church Design', 'Graphic designer'],
    ['JCSDF', 'JCSDF', 'Motion Graphics', 'Motion graphic designer'],
    ['JEMBATANSUARA', 'Projection', 'Mapping', 'Motion graphic designer'],
    ['GARDEN', 'Gratitude', 'Garden', 'Designer, developer'],
    ['HORTUS', 'Hortus', 'UI/UX', 'UI/UX designer'],
    ['LENE', 'Lenechels', 'Youtube', 'Video editor'],
    ['GARUDA', 'Garuda', 'Reels', 'Motion graphic designer']
  ];

  /* ---- Typing ---- */
  function type(el, text, done) {
    clearInterval(el._typing);
    if (calm) { el.textContent = text; if (done) done(); return; }
    var chars = Array.from(text), i = 0;
    el.textContent = '';
    el._typing = setInterval(function () {
      el.textContent += chars[i++];
      if (i >= chars.length) { clearInterval(el._typing); if (done) done(); }
    }, 32);
  }

  /* ======================================
     TITLES — every page title is made of letters that hop
     ====================================== */
  function hop(title) {
    title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim()); // read as one title
    (function split(node) {
      Array.from(node.childNodes).forEach(function (n) {
        if (n.nodeType === 1) return split(n);
        if (n.nodeType !== 3) return;
        var frag = document.createDocumentFragment(), word;
        Array.from(n.textContent).forEach(function (ch) {
          if (/\s/.test(ch)) { frag.append(' '); word = null; return; }
          if (!word) { word = document.createElement('span'); word.className = 'word'; frag.append(word); }
          var s = document.createElement('span');
          s.className = 'letter';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = ch;
          word.append(s);
        });
        n.replaceWith(frag);
      });
    })(title);
  }

  /* ======================================
     HERO (homepage)
     ====================================== */
  function initHero() {
    var h1 = $('.hero-text h1');
    if (!h1) return;

    hop(h1);

    var hello = $('.hero-bubble');
    var greetings = ['Hi, I’m Kenisha!', 'Halo, aku Kenisha!', '안녕, 난 Kenisha야!'], i = 0, timer;
    function next() {
      clearTimeout(timer);
      type(hello, greetings[i++ % greetings.length], function () {
        if (!calm) timer = setTimeout(next, 3200);
      });
    }
    hello.addEventListener('click', next);
    setTimeout(next, calm ? 0 : 1300);
  }

  /* ======================================
     DESK (homepage) — drag, throw, click
     ====================================== */
  function initDesk() {
    var desk = $('.desk');
    if (!desk) return;
    var tidy = $('.desk-tidy');
    var items = $$('.desk-item', desk), top = 10;

    items.forEach(function (el, i) {
      el.style.setProperty('--i', i);
      var x = 0, y = 0, vx = 0, vy = 0, startX, startY, lastX, lastY, lastT, down = false, moved = false, raf;

      function place() { el.style.translate = x + 'px ' + y + 'px'; }
      function clamp() {
        // Keep at least most of the object on the desk
        var minX = -el.offsetLeft - 10, maxX = desk.clientWidth - el.offsetLeft - el.offsetWidth + 10;
        var minY = -el.offsetTop - 10, maxY = desk.clientHeight - el.offsetTop - el.offsetHeight + 10;
        if (x < minX || x > maxX) { x = Math.max(minX, Math.min(maxX, x)); vx *= -0.5; }
        if (y < minY || y > maxY) { y = Math.max(minY, Math.min(maxY, y)); vy *= -0.5; }
      }
      function glide() {
        x += vx * 16; y += vy * 16;
        vx *= 0.92; vy *= 0.92;
        clamp(); place();
        if (Math.hypot(vx, vy) > 0.02) raf = requestAnimationFrame(glide);
      }

      el.addEventListener('dragstart', function (e) { e.preventDefault(); });
      el.addEventListener('pointerdown', function (e) {
        if (e.button) return;
        cancelAnimationFrame(raf);
        down = true; moved = false;
        startX = e.clientX - x; startY = e.clientY - y;
        lastX = e.clientX; lastY = e.clientY; lastT = e.timeStamp;
        vx = vy = 0;
        el.style.zIndex = ++top;
      });
      el.addEventListener('pointermove', function (e) {
        if (!down) return;
        var nx = e.clientX - startX, ny = e.clientY - startY;
        if (!moved) {
          if (Math.hypot(nx - x, ny - y) < 6) return;
          moved = true;
          el.setPointerCapture(e.pointerId);
          el.classList.add('dragging');
        }
        var dt = Math.max(1, e.timeStamp - lastT);
        vx = 0.6 * vx + 0.4 * (e.clientX - lastX) / dt;
        vy = 0.6 * vy + 0.4 * (e.clientY - lastY) / dt;
        lastX = e.clientX; lastY = e.clientY; lastT = e.timeStamp;
        x = nx; y = ny;
        clamp(); place();
      });
      function release(e) {
        if (!down) return;
        down = false;
        el.classList.remove('dragging');
        if (!moved) return;
        tidy.hidden = false;
        if (e.timeStamp - lastT > 80) vx = vy = 0; // held still before letting go
        if (!calm) raf = requestAnimationFrame(glide);
      }
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      document.addEventListener('pointerup', release);

      // A drag should never open the link
      el.addEventListener('click', function (e) {
        if (moved && e.detail) { e.preventDefault(); e.stopImmediatePropagation(); }
        moved = false;
      }, true);

      el._reset = function () {
        cancelAnimationFrame(raf);
        var from = x + 'px ' + y + 'px';
        x = y = vx = vy = 0;
        place();
        if (!calm) el.animate({ translate: [from, '0px 0px'] }, { duration: 600, easing: 'cubic-bezier(.34,1.3,.64,1)' });
      };
    });

    tidy.addEventListener('click', function () {
      items.forEach(function (el) { el._reset(); });
      tidy.hidden = true;
    });
    // Width only: phones also fire resize when the address bar hides
    var width = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      if (!tidy.hidden) tidy.click();
    });

    $('.desk-mail').addEventListener('click', function (e) {
      e.preventDefault();
      var field = $('#note-email');
      $('#message').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      setTimeout(function () { field.focus({ preventScroll: true }); }, calm ? 0 : 900);
    });

    if (!('IntersectionObserver' in window)) { desk.classList.add('set'); return; }
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      desk.classList.add('set');
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(desk);
  }

  /* ======================================
     FUN FACT TOYS (homepage)
     ====================================== */
  var TEAL = '#084c61', ORANGE = '#D84727';
  function initToys() {
    // Sushi
    var plate = $('.toy-sushi');
    if (!plate) return;
    var pieces = $$('.sushi', plate), empty = $('.sushi-empty', plate);
    pieces.forEach(function (p) {
      p.addEventListener('click', function () {
        p.classList.add('eaten');
        if (pieces.every(function (q) { return q.classList.contains('eaten'); })) {
          setTimeout(function () { empty.hidden = false; $('button', empty).focus({ preventScroll: true }); }, 300);
        }
      });
    });
    $('button', empty).addEventListener('click', function () {
      empty.hidden = true;
      pieces.forEach(function (p, i) { setTimeout(function () { p.classList.remove('eaten'); }, i * 70); });
      pieces[0].focus({ preventScroll: true });
    });

    // Singing
    var audio;
    function sing(freq) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audio = audio || new AC();
      audio.resume();
      var t = audio.currentTime, gain = audio.createGain();
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      gain.connect(audio.destination);
      [[1, 1], [2, 0.25]].forEach(function (h) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = 'triangle';
        o.frequency.value = freq * h[0];
        g.gain.value = h[1];
        o.connect(g); g.connect(gain);
        o.start(t); o.stop(t + 0.95);
      });
    }
    var mic = $('.mic'), stage = $('.toy-mic'), TUNE = [392, 440, 523.25, 587.33, 659.25, 587.33, 523.25, 440], beat = 0;
    mic.addEventListener('click', function () {
      sing(TUNE[beat++ % TUNE.length]);
      for (var i = 0; i < 5; i++) {
        var n = document.createElement('span'), side = i % 2 ? 1 : -1;
        n.className = 'music-note';
        n.textContent = ['♪', '♫', '♩', '♬'][(beat + i) % 4];
        n.style.color = i % 3 ? TEAL : ORANGE;
        n.setAttribute('aria-hidden', 'true');
        stage.append(n);
        var x = side * (70 + Math.random() * 80), y = Math.random() * 60 - 10, r = side * (10 + Math.random() * 20);
        n.animate(calm ? [{ transform: 'translate(' + x + 'px,' + -y + 'px)', opacity: 1 }, { transform: 'translate(' + x + 'px,' + -y + 'px)', opacity: 0 }] : [
          { transform: 'translate(0,0) scale(.3)', opacity: 0 },
          { transform: 'translate(' + x * 0.7 + 'px,' + -y * 0.6 + 'px) rotate(' + r + 'deg) scale(1.1)', opacity: 1, offset: 0.35 },
          { transform: 'translate(' + x + 'px,' + -y + 'px) rotate(' + -r + 'deg) scale(1)', opacity: 0 }
        ], { duration: 1500, delay: i * 70, easing: 'ease-out', fill: 'both' }).onfinish = n.remove.bind(n);
      }
    });

    // Youngest and only daughter: the crown
    var me = $('.crown-me');
    me.addEventListener('click', function () {
      var on = me.getAttribute('aria-pressed') !== 'true';
      me.setAttribute('aria-pressed', String(on));
    });

    // Favorite quote: a jar of notes, each one from a #todaysthankfulness video
    var NOTES = [
      ['catching a mosquito on the first try', 'rXpx9XiT98A'],
      ['my oldest brother’s wedding', 'vUXS7_fyLw4'],
      ['the crochet sprout my friend gave me', 'aanPt4CpctU'],
      ['a holiday while my laptop was broken', 'eHk8R056Oc8'],
      ['the paper flowers I made', 'A9FKKs68tGg'],
      ['riding the Whoosh back to Jakarta', '0bwC8BckWUg'],
      ['all the love for On a Budget', 'GmC55ouRDwk']
    ];
    // One note is always out to read; clicking folds it and drops it in the jar
    var jar = $('.jar');
    if (jar) {
      var box = jar.parentNode, paper = $('.jar-note', box), slips = $$('.slip', jar), hint = $('.fact-hint', box.parentNode), ask = hint.textContent, done = $('.sushi-empty', box), dropped = 0;
      var write = function () {
        var n = NOTES[dropped], full = !n;
        box.classList.toggle('full', full);
        paper.hidden = full;
        hint.textContent = full ? 'The jar is full!' : ask;
        if (full) return;
        $('span', paper).textContent = n[0];
        $('a', paper).href = 'https://www.youtube.com/shorts/' + n[1];
      };
      write();
      $('button', done).addEventListener('click', function (e) {
        e.stopPropagation(); // this click shouldn't drop a note as well
        dropped = 0;
        slips.forEach(function (s) { s.classList.remove('in'); });
        done.hidden = true;
        box.classList.remove('gone');
        write();
        jar.focus({ preventScroll: true });
      });
      box.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        if (dropped === NOTES.length) return;
        if (!calm && paper.animate) {
          var fold = paper.cloneNode(true);
          fold.setAttribute('aria-hidden', 'true');
          fold.removeAttribute('aria-live');
          box.append(fold);
          fold.animate([
            { transform: 'none' },
            { transform: 'translateY(-4px) scale(.45, .4)', offset: 0.45 },
            { transform: 'translateY(48px) scale(.12, .16) rotate(24deg)' }
          ], { duration: 380, easing: 'ease-in', fill: 'forwards' }).onfinish = fold.remove.bind(fold);
        }
        slips[dropped++].classList.add('in');
        write();
        // Full: time to read the label, then the jar is put away
        if (dropped === NOTES.length) setTimeout(function () {
          var focused = document.activeElement === jar;
          box.classList.add('gone');
          setTimeout(function () {
            done.hidden = false;
            if (focused) $('button', done).focus({ preventScroll: true });
          }, calm ? 0 : 300);
        }, 4000);
        if (!calm && paper.animate) paper.animate([
          { transform: 'translateY(-140px) rotate(-5deg)' }, { transform: 'none' }
        ], { duration: 450, delay: 420, easing: 'cubic-bezier(.34, 1.3, .64, 1)', fill: 'backwards' });
      });
    }
  }

  /* ======================================
     PICK ONE FOR ME (Arts & Media)
     ====================================== */
  function initPicker() {
    var btn = $('.pick-btn');
    if (!btn) return;
    var box = document.createElement('dialog');
    box.className = 'picker';
    box.setAttribute('aria-label', 'A random project');
    box.innerHTML = '<img alt=""><h3 aria-live="polite"></h3><div class="picker-actions">' +
      '<a class="play-btn">Open project</a><button type="button" class="play-btn ghost">Pick again</button></div>';
    document.body.append(box);
    var img = $('img', box), title = $('h3', box), actions = $('.picker-actions', box), timer, last;

    function spin() {
      clearTimeout(timer);
      // Only flip through artwork the browser already has
      var ready = PROJECTS.filter(function (p) {
        var pic = $('a[href="' + p[0] + '.html"] img');
        return pic && pic.complete && pic.naturalWidth;
      });
      if (!ready.length) ready = PROJECTS;
      box.classList.remove('landed');
      actions.classList.add('wait');
      title.textContent = '';
      var turns = calm ? 1 : 16, wait = 60;
      (function step() {
        var p;
        do { p = rand(ready); } while (ready.length > 1 && p === last);
        last = p;
        img.src = $('a[href="' + p[0] + '.html"] img').src;
        if (--turns > 0) { wait *= 1.13; timer = setTimeout(step, wait); return; }
        title.textContent = p[1] + ' ' + p[2];
        $('a', actions).href = p[0] + '.html';
        actions.classList.remove('wait');
        box.classList.add('landed');
      })();
    }
    btn.addEventListener('click', function () { box.showModal(); spin(); });
    $('button', actions).addEventListener('click', spin);
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    box.addEventListener('close', function () { clearTimeout(timer); });
  }

  /* ======================================
     NEXT PROJECT (project pages)
     ====================================== */
  function initNext() {
    var i = PROJECTS.findIndex(function (p) { return p[0] === page; });
    var footer = $('footer');
    if (i < 0 || !footer) return;
    var p = PROJECTS[(i + 1) % PROJECTS.length];
    var a = document.createElement('a');
    a.className = 'next-project';
    a.href = p[0] + '.html';
    a.innerHTML = '<small>Next project</small>' + p[1] + ' <em>' + p[2] + '</em> <span aria-hidden="true">→</span>';
    footer.before(a);
  }

  /* ======================================
     LEAVE A NOTE — FormSubmit forwards it to the address in the footer.
     The very first note triggers an activation email that has to be confirmed.
     ====================================== */
  function initNote() {
    var form = $('.note-form');
    if (!form) return;
    var status = $('.note-status', form), btn = $('button', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var to = document.getElementById('email').textContent.trim();
      var from = form.elements.email.value.trim(), note = form.elements.message.value.trim();
      if (!note) { form.elements.message.focus(); return; }
      btn.disabled = true;
      btn.textContent = 'Sending…';
      status.textContent = '';
      fetch('https://formsubmit.co/ajax/' + to, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: from, message: note, _honey: form.elements._honey.value, _subject: 'New note from your portfolio', _template: 'box' })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (String(d.success) !== 'true') throw new Error(d.message);
        form.classList.add('sent');
        status.textContent = 'Sent! I’ll write back to ' + from + ' soon.';
      }).catch(function () {
        // Keep what they wrote and offer their own email app instead
        var a = document.createElement('a');
        a.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Hi Kenisha!') + '&body=' + encodeURIComponent(note);
        a.textContent = 'Send it from your email app';
        status.replaceChildren('That didn’t go through. ', a, ' instead?');
        btn.disabled = false;
        btn.textContent = 'Try again';
      });
    });
  }

  /* ======================================
     CLICK STARS (the ✦ from the marquee)
     ====================================== */
  function initStars() {
    if (calm || !Element.prototype.animate) return;
    document.addEventListener('click', function (e) {
      if (!e.detail) return; // keyboard
      for (var i = 0; i < 6; i++) {
        var s = document.createElement('span'), a = (i / 6) * Math.PI * 2 + 0.4, d = 34 + Math.random() * 26;
        s.className = 'click-star';
        s.textContent = '✦';
        s.setAttribute('aria-hidden', 'true');
        s.style.left = e.clientX - 8 + 'px';
        s.style.top = e.clientY - 9 + 'px';
        document.body.append(s);
        s.animate([
          { transform: 'scale(.3)', opacity: 1 },
          { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) rotate(120deg) scale(1)', opacity: 0 }
        ], { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }).onfinish = s.remove.bind(s);
      }
    });
  }

  /* ======================================
     SCROLL — progress line, marquee speed
     ====================================== */
  function initScroll() {
    var line = document.createElement('div');
    line.className = 'scroll-line';
    document.body.append(line);

    var track = $('.marquee-track');
    if (track) {
      var glyphs = ['✦', '☻', '✿', '☼'];
      $$('.marquee-star', track).forEach(function (s, i) { s.textContent = glyphs[i % 4] + '\uFE0E'; });
    }
    var run = !calm && track && track.getAnimations ? track.getAnimations()[0] : null;
    // Start deep into the loop so it has room to run backwards
    if (run) run.currentTime = 25000 * 400;

    var last = scrollY, speed = 0, dir = 1, ticking = false;
    function frame() {
      speed *= 0.93;
      if (speed < 0.05) speed = 0;
      run.playbackRate = dir * (1 + speed);
      if (speed) requestAnimationFrame(frame); else ticking = false;
    }
    function update() {
      var y = scrollY, d = y - last, max = root.scrollHeight - innerHeight;
      last = y;
      line.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (!run || !d) return;
      track.style.setProperty('--turn', y / 2 + 'deg');
      dir = d > 0 ? 1 : -1;
      speed = Math.min(12, Math.max(speed, Math.abs(d) / 4));
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* ======================================
     PROJECT LIST (Arts & Media)
     ====================================== */
  function initList() {
    var btn = $('.view-btn');
    if (!btn) return;
    var wrap = $('.artsandmedia .content-section');
    var list = document.createElement('ol');
    list.className = 'project-list';
    list.hidden = true;
    PROJECTS.forEach(function (p, i) {
      var li = document.createElement('li');
      li.innerHTML = '<a href="' + p[0] + '.html"><span class="num">' + String(i + 1).padStart(2, '0') +
        '</span><span>' + p[1] + ' <em>' + p[2] + '</em></span></a>';
      list.append(li);
    });
    wrap.prepend(list);

    // Name and role under every card, so nobody has to hover to find out
    PROJECTS.forEach(function (p) {
      var card = $('.project-card[href="' + p[0] + '.html"]');
      if (!card) return;
      var fig = document.createElement('div');
      fig.className = 'project-fig';
      card.replaceWith(fig);
      $('img', card).alt = p[1] + ' ' + p[2];
      var cap = document.createElement('div');
      cap.className = 'project-cap';
      cap.innerHTML = '<strong>' + p[1] + ' <em>' + p[2] + '</em></strong>' + p[3];
      fig.append(card, cap);
    });

    var peek = document.createElement('img');
    peek.className = 'list-peek';
    peek.alt = '';
    document.body.append(peek);
    list.addEventListener('pointermove', function (e) {
      var a = e.target.closest('a');
      if (!a || e.pointerType === 'touch') return;
      var src = $('.project-card[href="' + a.getAttribute('href') + '"] img').src;
      if (peek.src !== src) peek.src = src;
      var x = Math.min(innerWidth - 270, e.clientX + 40), y = Math.max(10, Math.min(innerHeight - 310, e.clientY - 150));
      peek.style.translate = x + 'px ' + y + 'px';
      peek.style.rotate = Math.max(-10, Math.min(10, e.movementX)) + 'deg';
      peek.classList.add('show');
    });
    list.addEventListener('pointerleave', function () { peek.classList.remove('show'); });

    function show(asList) {
      wrap.classList.toggle('as-list', asList);
      list.hidden = !asList;
      btn.textContent = asList ? 'See as a grid' : 'See as a list';
      peek.classList.remove('show');
      try { sessionStorage.setItem('arts-list', asList ? '1' : ''); } catch (e) { /* not remembered */ }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
    btn.addEventListener('click', function () { show(list.hidden); });
    var saved = '';
    try { saved = sessionStorage.getItem('arts-list'); } catch (e) { /* default view */ }
    if (saved) show(true);
  }

  /* ======================================
     MEADOW — flowers from the Gratitude Garden (GARDEN.html)
     ====================================== */
  function initGarden() {
    $$('.meadow').forEach(growMeadow);
    var spot = $('[data-garden]');
    if (!spot) return;
    // Starts once the page itself is ready, so the garden has usually grown
    // by the time someone presses "Plant a flower"
    function plant() {
      var frame = document.createElement('iframe');
      frame.title = 'Gratitude Garden';
      // The garden's welcome popup takes focus, which would drag the page down
      // to it. While it loads the frame is fixed to the screen (invisible), so
      // there is nothing to scroll to; it drops into place once that is over.
      frame.className = 'arriving';
      frame.style.width = spot.clientWidth + 'px';
      frame.style.height = spot.clientHeight + 'px';
      var watch, land = function () {
        clearInterval(watch);
        if (document.activeElement === frame) frame.blur();
        frame.removeAttribute('style');
        frame.className = '';
      };
      frame.addEventListener('load', function () {
        var tries = 0;
        watch = setInterval(function () {
          if (document.activeElement === frame || ++tries > 40) land();
        }, 100);
      }, { once: true });
      frame.src = spot.dataset.garden;
      spot.append(frame);
    }
    if (document.readyState === 'complete') plant();
    else window.addEventListener('load', plant, { once: true });
  }

  function growMeadow(field) {
    var garden = window.GardenFlowers;
    if (!garden) return;
    var few = field.clientWidth < 700; // every other flower on a phone
    garden.rows.forEach(function (row, i) {
      if (few && i % 2) return;
      var el = document.createElement('span'), art = document.createElement('canvas');
      el.className = 'flower';
      el.setAttribute('aria-hidden', 'true');
      el.style.left = row[0] / 14.4 + '%';
      el.style.setProperty('--d', i * 70 + 'ms');
      garden.paint(art, row);
      el.append(art);
      field.append(el);
    });

    // Stems lean away as the cursor brushes past
    if (!calm) field.addEventListener('pointermove', function (e) {
      $$('.flower', field).forEach(function (el) {
        var r = el.getBoundingClientRect(), d = r.left + r.width / 2 - e.clientX;
        el.style.rotate = Math.abs(d) < 110 ? (d < 0 ? -1 : 1) * (1 - Math.abs(d) / 110) * 20 + 'deg' : '0deg';
      });
    });
    field.addEventListener('pointerleave', function () {
      $$('.flower', field).forEach(function (el) { el.style.rotate = '0deg'; });
    });

    if (calm) { field.classList.add('grown'); return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { field.classList.add('grown'); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(field);
  }

  /* ======================================
     MENU — comes back as a slim bar when you scroll up
     ====================================== */
  function initMenu() {
    var head = $('header'), bar = $('.navbar'), burger = $('.burger'), links = $('.nav-links');
    if (!head || !bar) return;
    var tall = 0, last = window.scrollY;
    // Full-screen openings need to know how tall the menu is
    function measure() {
      if (bar.classList.contains('slim')) return;
      if (links && links.classList.contains('show')) return;
      tall = head.offsetHeight;
      document.documentElement.style.setProperty('--header', tall + 'px');
    }
    measure();
    if (window.ResizeObserver) new ResizeObserver(measure).observe(head);

    function slim(on) {
      if (on === bar.classList.contains('slim')) return;
      head.style.height = on ? tall + 'px' : '';
      bar.classList.toggle('slim', on);
    }
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y <= 2) { slim(false); bar.classList.remove('back'); last = y; return; }
      if (Math.abs(y - last) < 6) return;
      var up = y < last;
      last = y;
      if (y > tall) slim(true);
      var open = links && links.classList.contains('show');
      bar.classList.toggle('back', bar.classList.contains('slim') && (up || !!open));
    }, { passive: true });
    window.addEventListener('resize', function () { if (window.scrollY <= 2) slim(false); });
    // Tabbing into a hidden menu brings it into view
    bar.addEventListener('focusin', function () { if (bar.classList.contains('slim')) bar.classList.add('back'); });

    if (burger && links) {
      var sync = function () { burger.setAttribute('aria-expanded', String(links.classList.contains('show'))); };
      new MutationObserver(sync).observe(links, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && links.classList.contains('show')) { links.classList.remove('show'); burger.focus(); }
      });
    }
  }

  /* ======================================
     PROJECT ARTWORK — click to look closer
     ====================================== */
  function initZoom() {
    var art = $('.case-art');
    if (!art || !window.HTMLDialogElement) return;
    var box = document.createElement('dialog');
    box.className = 'zoom';
    box.setAttribute('aria-label', 'Artwork, full size');
    box.setAttribute('data-lenis-prevent', '');
    box.innerHTML = '<button type="button" class="zoom-close" aria-label="Close">✕</button><img alt="">';
    document.body.append(box);
    art.addEventListener('click', function () {
      var img = $('img', box);
      img.src = art.dataset.full;
      img.alt = $('img', art).alt;
      box.showModal();
      box.scrollTop = 0;
    });
    box.addEventListener('click', function () { box.close(); });
  }

  /* ======================================
     FOOTER — copy my email, back to top
     ====================================== */
  function initFooter() {
    var btn = $('.foot-email'), top = $('.foot-top');
    if (!btn || !top) return;
    var label = $('.foot-copy', btn), mail = $('#email', btn), timer;
    btn.addEventListener('click', function () {
      var text = mail.textContent.trim();
      function say(word) {
        label.textContent = word;
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = 'Copy'; }, 2000);
      }
      function failed() { // no clipboard access: select it so they can copy it themselves
        getSelection().selectAllChildren(mail);
        say('Selected');
      }
      if (!navigator.clipboard) return failed();
      navigator.clipboard.writeText(text).then(function () { say('Copied!'); }, failed);
    });
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
      var logo = $('.navbar a');
      if (logo) logo.focus({ preventScroll: true });
    });
  }

  initFooter();
  initScroll();
  initHero();
  initMenu();
  $$('.page-head h1, .case h1, .content-title').forEach(hop);
  initGarden();
  initDesk();
  initToys();
  initNote();
  initPicker();
  initList();
  initNext();
  initZoom();
  initStars();
})();
