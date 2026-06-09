
window.addEventListener('load', function() {
  setTimeout(function() {
    document.getElementById('loader').classList.add('hidden');
  }, 1400);
});

// Efecto scramble en el título del hero
(function() {
  var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
  var lines = document.querySelectorAll('.hero h1 .anim-line');

  function scramble(el, finalText, duration, startDelay) {
    setTimeout(function() {
      var steps = 18;
      var interval = duration / steps;
      var step = 0;
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
      var timer = setInterval(function() {
        var progress = step / steps;
        var revealed = Math.floor(progress * finalText.length);
        var result = '';
        for (var i = 0; i < finalText.length; i++) {
          if (finalText[i] === ' ') { result += ' '; continue; }
          if (i < revealed) {
            result += finalText[i];
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        el.textContent = result;
        step++;
        if (step > steps) {
          clearInterval(timer);
          el.textContent = finalText;
        }
      }, interval);
    }, startDelay);
  }

  var originals = [];
  lines.forEach(function(el) { originals.push(el.textContent.trim().toUpperCase()); });

  // Desactivar la animación CSS y usar JS
  lines.forEach(function(el) {
    el.style.animation = 'none';
    el.style.opacity = '0';
  });

  var delays = [1400, 1750, 2100, 2450];
  lines.forEach(function(el, i) {
    scramble(el, originals[i], 600, delays[i]);
  });

  // Glitch periódico + glow una vez que todo apareció
  var h1 = document.querySelector('.hero h1');
  setTimeout(function() {
    h1.classList.add('hero-title-glow');

    function doGlitch() {
      h1.classList.add('glitch-active');
      setTimeout(function() { h1.classList.remove('glitch-active'); }, 400);
      setTimeout(doGlitch, 3000 + Math.random() * 4000);
    }
    setTimeout(doGlitch, 1000);
  }, 3200);
})();


var cursor = document.getElementById('cursor');

document.addEventListener('mousemove', function(e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

var clickables = document.querySelectorAll('a, button, .serv-card, .genero-pill');

clickables.forEach(function(el) {
  el.addEventListener('mouseenter', function() { cursor.classList.add('grow'); });
  el.addEventListener('mouseleave', function() { cursor.classList.remove('grow'); });
});


var nav = document.getElementById('nav');

window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});


var hamburger = document.getElementById('hamburger');
var mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

var mobileLinks = document.querySelectorAll('.mobile-nav a');

mobileLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});


var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

var reveals = document.querySelectorAll('.reveal');
reveals.forEach(function(el) { observer.observe(el); });


var pills    = document.querySelectorAll('.genero-pill');
var nameEl   = document.getElementById('generoName');
var descEl   = document.getElementById('generoDesc');

pills.forEach(function(pill) {
  pill.addEventListener('click', function() {

    pills.forEach(function(p) { p.classList.remove('active'); });

    pill.classList.add('active');

    nameEl.style.opacity = '0';
    descEl.style.opacity = '0';

    setTimeout(function() {
      nameEl.textContent  = pill.textContent;
      descEl.textContent  = pill.getAttribute('data-desc');
      nameEl.style.opacity = '1';
      descEl.style.opacity = '1';
    }, 200);

  });
});


var form    = document.getElementById('form');
var formMsg = document.getElementById('formMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault(); 
  var nombre  = document.getElementById('nombre').value.trim();
  var apellido = document.getElementById('apellido').value.trim();
  var email   = document.getElementById('email').value.trim();
  var mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !apellido) {
    mostrarMensaje('Ingresa tu nombre completo.', 'error');
    return;
  }
  if (!email || !email.includes('@')) {
    mostrarMensaje('El correo no es válido.', 'error');
    return;
  }
  if (mensaje.length < 20) {
    mostrarMensaje('Cuéntanos un poco más (mínimo 20 caracteres).', 'error');
    return;
  }

  mostrarMensaje('✓ Mensaje enviado — Te contactaremos pronto.', 'ok');
  form.reset();
});

function mostrarMensaje(texto, tipo) {
  formMsg.textContent = texto;
  formMsg.style.display = 'block';
  formMsg.style.color = tipo === 'error' ? '#e05050' : '#c9a84c';

  setTimeout(function() {
    formMsg.style.display = 'none';
  }, 5000);
}

var anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

document.querySelectorAll('.btn-mute').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var canal = this.closest('.canal');
    this.classList.toggle('active');
    canal.querySelectorAll('.vu-bar').forEach(function(bar) {
      bar.style.animationPlayState =
        btn.classList.contains('active') ? 'paused' : 'running';
    });
  });
});

document.querySelectorAll('.btn-solo').forEach(function(btn) {
  btn.addEventListener('click', function() {
    this.classList.toggle('active');
  });
});

