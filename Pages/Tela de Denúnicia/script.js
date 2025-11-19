var defaultLat = -23.55052, defaultLng = -46.633308;
var map = L.map('map').setView([defaultLat, defaultLng], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(map);

var marker = L.marker([defaultLat, defaultLng], {draggable:true}).addTo(map);

function updateCoords(lat, lng) {
  document.getElementById('lat').value = lat;
  document.getElementById('lng').value = lng;
  document.getElementById('coords').textContent = 
    'Latitude: ' + lat.toFixed(6) + ' | Longitude: ' + lng.toFixed(6);
}
updateCoords(defaultLat, defaultLng);

map.on('click', function(e) {
  marker.setLatLng(e.latlng);
  updateCoords(e.latlng.lat, e.latlng.lng);
});

marker.on('dragend', function() {
  var pos = marker.getLatLng();
  updateCoords(pos.lat, pos.lng);
});

// Localização do usuário
document.getElementById('locBtn').addEventListener('click', function(e) {
  e.preventDefault();
  if (!navigator.geolocation) {
    alert('Geolocalização não é suportada por este navegador.');
    return;
  }
  this.disabled = true;
  this.textContent = 'Localizando...';
  navigator.geolocation.getCurrentPosition(position => {
    var lat = position.coords.latitude;
    var lng = position.coords.longitude;
    map.setView([lat, lng], 17);
    marker.setLatLng([lat, lng]);
    updateCoords(lat, lng);
    this.disabled = false;
    this.innerHTML = '<i class="bi bi-geo-alt-fill"></i> Usar minha localização';
  }, err => {
    alert('Erro ao obter localização: ' + err.message);
    this.disabled = false;
    this.innerHTML = '<i class="bi bi-geo-alt-fill"></i> Usar minha localização';
  });
});

// Upload de arquivos
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
document.getElementById('addFile').addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  fileList.innerHTML = '';
  Array.from(fileInput.files).forEach((file, idx) => {
    const span = document.createElement('span');
    span.textContent = file.name;
    const removeIcon = document.createElement('i');
    removeIcon.className = 'bi bi-x';
    removeIcon.onclick = () => {
      const dt = new DataTransfer();
      Array.from(fileInput.files).forEach((f, i) => { if (i !== idx) dt.items.add(f); });
      fileInput.files = dt.files;
      span.remove();
    };
    span.appendChild(removeIcon);
    fileList.appendChild(span);
  });
});

// Envio
document.getElementById('sendBtn').addEventListener('click', e => {
  e.preventDefault();
  const tipo = document.getElementById('tipo').value;
  const descricao = document.getElementById('descricao').value;
  const lat = document.getElementById('lat').value;
  const lng = document.getElementById('lng').value;
  if (!tipo) { alert('Selecione o tipo de denúncia.'); return; }
  alert(`Dados prontos para envio:\\nTipo: ${tipo}\\nLat: ${lat}\\nLng: ${lng}\\nDescrição: ${descricao}`);
});

// Formulario 
const toggleBtn = document.getElementById('toggleViewBtn');
const mapSection = document.getElementById('mapSection');
const formSection = document.getElementById('formSection');
let showingMap = false;

toggleBtn.addEventListener('click', () => {
  showingMap = !showingMap;
  if (showingMap) {
    mapSection.style.display = 'block';
    formSection.style.display = 'none';
    toggleBtn.innerHTML = '<i class="bi bi-ui-checks"></i> Ver Formulário';
    setTimeout(() => map.invalidateSize(), 300);
  } else {
    mapSection.style.display = 'none';
    formSection.style.display = 'block';
    toggleBtn.innerHTML = '<i class="bi bi-map"></i> Ver Mapa';
  }
});

function checkScreenSize() {
  if (window.innerWidth <= 992) {
    mapSection.style.display = 'none';
    formSection.style.display = 'block';
    toggleBtn.style.display = 'block';
    showingMap = false;
  } else {
    mapSection.style.display = 'block';
    formSection.style.display = 'block';
    toggleBtn.style.display = 'none';
  }
}

window.addEventListener('resize', checkScreenSize);
checkScreenSize();

window.addEventListener('resize', () => {
  map.invalidateSize();
});
