// ==================== CONFIGURACIÓN CENTRAL ====================
// CAMBIA ESTA URL POR LA DE TU APPS SCRIPT
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwPrNUb5UzI7ISuEX4HfBf9k3DoQNyaScqXI-JThCZQAD2_7Sicq9iyVZM7OhlEO7snkw/exec';

// Salones del circuito
const SALONES = [
    { id: 'salon1', num: 1, nombre: '🏛️ Raíces Mayas y Arqueología', titulo: 'Raíces Mayas' },
    { id: 'salon2', num: 2, nombre: '🍽️ Gastronomía Tradicional', titulo: 'Gastronomía' },
    { id: 'salon3', num: 3, nombre: '🧵 Textiles y Artesanías', titulo: 'Textiles' },
    { id: 'salon4', num: 4, nombre: '📖 Leyendas y Tradiciones', titulo: 'Leyendas' },
    { id: 'salon5', num: 5, nombre: '🌋 Ecoturismo y Aventura', titulo: 'Ecoturismo' },
    { id: 'salon6', num: 6, nombre: '🎙️ Voxify Cultural', titulo: 'Voxify' }
];

// Funciones auxiliares
function mostrarMensaje(texto, tipo = 'success') {
    Swal.fire({
        icon: tipo,
        title: texto,
        timer: 2000,
        showConfirmButton: false,
        position: 'center'
    });
}

function mostrarError(texto) {
    Swal.fire({
        icon: 'error',
        title: 'Error',
        text: texto,
        confirmButtonColor: '#1e3a8a'
    });
}