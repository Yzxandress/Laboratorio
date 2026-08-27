// Navegación entre secciones
function switchSection(sectionId, element) {
    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    document.querySelectorAll('.tab-section').forEach(sec => sec.style.display = 'none');

    const activeSection = document.getElementById(`section-${sectionId}`);
    if (activeSection) {
        activeSection.style.display = 'block';
    }
}

// Control de Ventana Modal
function openModal() {
    document.getElementById('modal-triaje').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal-triaje').style.display = 'none';
}

// Notificaciones flotantes Toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 3000);
}

// Filtro de búsqueda dinámica en tablas
function filterTable(modulo) {
    const input = document.getElementById(`search-${modulo}`).value.toLowerCase();
    const rows = document.querySelectorAll(`#tabla-${modulo} tr`);

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? '' : 'none';
    });
}