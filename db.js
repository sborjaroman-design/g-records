
var ARTISTAS_INICIALES = [
  {
    id: 1,
    nombre: "G Yostin",
    genero: "Urbano",
    descripcion: "Artista firmado por G Records Studio.",
    color: "gold"
  },
  {
    id: 2,
    nombre: "Grevy",
    genero: "Urbano",
    descripcion: "Artista firmado por G Records Studio.",
    color: "purple"
  },
  {
    id: 3,
    nombre: "Jey H",
    genero: "Urbano",
    descripcion: "Artista firmado por G Records Studio.",
    color: "green"
  },
  {
    id: 4,
    nombre: "Jey Ex",
    genero: "Urbano",
    descripcion: "Artista firmado por G Records Studio.",
    color: "red"
  },
  {
    id: 5,
    nombre: "Mr Way",
    genero: "Urbano",
    descripcion: "Artista firmado por G Records Studio.",
    color: "blue"
  }
];

function obtenerArtistas() {
  var data = localStorage.getItem('grecords_artistas');
  if (data) {
    return JSON.parse(data); 
  } else {
    guardarArtistas(ARTISTAS_INICIALES);
    return ARTISTAS_INICIALES;
  }
}

function guardarArtistas(lista) {
  localStorage.setItem('grecords_artistas', JSON.stringify(lista));
}

function agregarArtista(artista) {
  var lista = obtenerArtistas();
  artista.id = Date.now();
  lista.push(artista);
  guardarArtistas(lista);
  return artista;
}

function eliminarArtista(id) {
  var lista = obtenerArtistas();
  // filter devuelve todos EXCEPTO el que tiene ese ID
  var nueva = lista.filter(function(a) { return a.id !== id; });
  guardarArtistas(nueva);
}


function obtenerMensajes() {
  var data = localStorage.getItem('grecords_mensajes');
  if (data) {
    return JSON.parse(data);
  }
  return []; 
}

function guardarMensaje(mensaje) {
  var lista = obtenerMensajes();
  mensaje.id   = Date.now();       
  mensaje.fecha = new Date().toLocaleDateString('es-CO'); 
  mensaje.hora  = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  lista.unshift(mensaje); 
  localStorage.setItem('grecords_mensajes', JSON.stringify(lista));
}


function eliminarMensaje(id) {
  var lista = obtenerMensajes();
  var nueva = lista.filter(function(m) { return m.id !== id; });
  localStorage.setItem('grecords_mensajes', JSON.stringify(nueva));
}

function limpiarTodo() {
  localStorage.removeItem('grecords_artistas');
  localStorage.removeItem('grecords_mensajes');
}