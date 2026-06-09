
var cursor = document.getElementById('cursor');
document.addEventListener('mousemove', function(e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

document.getElementById('hamburger').addEventListener('click', function() {
  this.classList.toggle('open');
  document.getElementById('mobileNav').classList.toggle('open');
});


var adminLinks   = document.querySelectorAll('.admin-link');
var adminSections = document.querySelectorAll('.admin-section');

adminLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    var seccion = this.getAttribute('data-section');

    adminLinks.forEach(function(l)   { l.classList.remove('active'); });
    adminSections.forEach(function(s) { s.classList.remove('active'); });

    this.classList.add('active');
    document.getElementById('sec-' + seccion).classList.add('active');
  });
});


function renderizarMensajes() {
  var lista  = obtenerMensajes(); 
  var cont   = document.getElementById('mensajesLista');
  var empty  = document.getElementById('emptyMensajes');
  var badge  = document.getElementById('badgeMensajes');

  badge.textContent = lista.length;
  cont.innerHTML = '';

  if (lista.length === 0) {
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  lista.forEach(function(msg) {
    var card = document.createElement('div');
    card.className = 'mensaje-card';
    card.innerHTML =
      '<div class="msg-head">' +
        '<div>' +
          '<span class="msg-nombre">' + msg.nombre + ' ' + msg.apellido + '</span>' +
          '<span class="msg-genero">' + (msg.genero || '—') + '</span>' +
        '</div>' +
        '<div class="msg-meta">' +
          '<span class="msg-fecha">' + msg.fecha + ' · ' + msg.hora + '</span>' +
          '<button class="btn-eliminar" data-id="' + msg.id + '">✕ Eliminar</button>' +
        '</div>' +
      '</div>' +
      '<div class="msg-body">' +
        '<div class="msg-campo"><span>Correo</span>' + msg.email + '</div>' +
        '<div class="msg-campo"><span>Servicio</span>' + (msg.servicio || '—') + '</div>' +
        '<div class="msg-mensaje"><span>Mensaje</span><p>' + msg.mensaje + '</p></div>' +
      '</div>';

    cont.appendChild(card);
  });

  cont.querySelectorAll('.btn-eliminar').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var id = parseInt(this.getAttribute('data-id'));
      eliminarMensaje(id); 
      renderizarMensajes();
    });
  });
}

renderizarMensajes();

function renderizarArtistasAdmin() {
  var lista  = obtenerArtistas(); 
  var cont   = document.getElementById('artistasAdminLista');
  var badge  = document.getElementById('badgeArtistas');

  badge.textContent = lista.length;
  cont.innerHTML = '';

  lista.forEach(function(artista) {
    var fila = document.createElement('div');
    fila.className = 'artista-fila';
    fila.innerHTML =
      '<div class="artista-fila-inicial color-' + artista.color + '">' +
        artista.nombre.charAt(0).toUpperCase() +
      '</div>' +
      '<div class="artista-fila-info">' +
        '<strong>' + artista.nombre + '</strong>' +
        '<span>' + artista.genero + '</span>' +
      '</div>' +
      '<p class="artista-fila-desc">' + artista.descripcion + '</p>' +
      '<button class="btn-eliminar" data-id="' + artista.id + '">✕</button>';

    cont.appendChild(fila);
  });

  cont.querySelectorAll('.btn-eliminar').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var id = parseInt(this.getAttribute('data-id'));
      if (confirm('¿Eliminar este artista?')) {
        eliminarArtista(id); 
        renderizarArtistasAdmin();
      }
    });
  });
}

renderizarArtistasAdmin();

document.getElementById('btnAgregarArtista').addEventListener('click', function() {
  var nombre = document.getElementById('newNombre').value.trim();
  var genero = document.getElementById('newGenero').value;
  var desc   = document.getElementById('newDesc').value.trim();
  var color  = document.getElementById('newColor').value;
  var msg    = document.getElementById('addMsg');

  if (!nombre || !genero || !desc) {
    msg.textContent = '⚠ Completa todos los campos.';
    msg.style.color = '#e05050';
    return;
  }

  agregarArtista({ nombre: nombre, genero: genero, descripcion: desc, color: color });

  document.getElementById('newNombre').value = '';
  document.getElementById('newGenero').value = '';
  document.getElementById('newDesc').value   = '';

  msg.textContent = '✓ Artista agregado.';
  msg.style.color = '#c9a84c';
  setTimeout(function() { msg.textContent = ''; }, 3000);

  renderizarArtistasAdmin();
});


document.getElementById('btnLimpiar').addEventListener('click', function() {
  if (confirm('¿Seguro que quieres borrar TODOS los datos? Esto no se puede deshacer.')) {
    limpiarTodo(); 
    renderizarMensajes();
    renderizarArtistasAdmin();
  }
});