
var cursor = document.getElementById('cursor');
document.addEventListener('mousemove', function(e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

var hamburger = document.getElementById('hamburger');
var mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(function(el) {
  observer.observe(el);
});

function renderizarArtistas(lista) {
  var grid = document.getElementById('artistasGrid');
  var sinResultados = document.getElementById('sinResultados');

  grid.innerHTML = ''; 

  if (lista.length === 0) {
    sinResultados.style.display = 'block';
    return;
  }

  sinResultados.style.display = 'none';

  lista.forEach(function(artista) {
    var inicial = artista.nombre.charAt(0).toUpperCase();

    var card = document.createElement('div');
    card.className = 'artista-card reveal';
    card.innerHTML =
      '<div class="artista-inicial color-' + artista.color + '">' + inicial + '</div>' +
      '<div class="artista-info">' +
        '<span class="artista-genero">' + artista.genero + '</span>' +
        '<h3>' + artista.nombre + '</h3>' +
        '<p>' + artista.descripcion + '</p>' +
      '</div>';

    grid.appendChild(card);

    observer.observe(card);
  });
}

var filtros = document.querySelectorAll('.filtro');
var todosLosArtistas = obtenerArtistas(); 

renderizarArtistas(todosLosArtistas);

filtros.forEach(function(btn) {
  btn.addEventListener('click', function() {

    filtros.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var generoSeleccionado = btn.getAttribute('data-genero');

    if (generoSeleccionado === 'todos') {
      renderizarArtistas(todosLosArtistas);
    } else {
      var filtrados = todosLosArtistas.filter(function(a) {
        return a.genero === generoSeleccionado;
      });
      renderizarArtistas(filtrados);
    }
  });
});