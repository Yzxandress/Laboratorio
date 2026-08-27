// Datos Iniciales de Ejemplo
const defaultCitas = [
    { id: 1, fecha: '2026-03-01', hora: '09:00', cliente: 'Carlos Mendoza', mascota: 'Fiddo', servicio: 'Consulta Médica' },
    { id: 2, fecha: '2026-03-01', hora: '10:00', cliente: 'Ana Gómez', mascota: 'Luna', servicio: 'Estética Animal' }
];

const defaultExpedientes = [
    { id: 'KPET-001', nombre: 'Fiddo', raza: 'Canino / Beagle', dueno: 'Carlos Mendoza', diag: 'Consulta de rutina. Vacunación completa.' },
    { id: 'KPET-002', nombre: 'Luna', raza: 'Felino / Persa', dueno: 'Ana Gómez', diag: 'Higienización y baño medicado.' }
];

const defaultInventario = [
    { codigo: 'MED-101', nombre: 'Amoxicilina 250mg', stock: 45 },
    { codigo: 'INS-201', nombre: 'Jeringas 3ml', stock: 5 },
    { codigo: 'VAC-301', nombre: 'Vacuna Antirrábica', stock: 8 }
];

// Instancia de Variables Globales desde LocalStorage
let citas = JSON.parse(localStorage.getItem('kpets_citas')) || defaultCitas;
let expedientes = JSON.parse(localStorage.getItem('kpets_expedientes')) || defaultExpedientes;
let inventario = JSON.parse(localStorage.getItem('kpets_inventario')) || defaultInventario;

// Actualización de KPIs en Pantalla
function updateKPIs() {
    document.getElementById('kpi-citas-count').innerText = citas.length;
    document.getElementById('kpi-exp-count').innerText = expedientes.length;
    
    const bajoStock = inventario.filter(i => parseInt(i.stock) < 10).length;
    document.getElementById('kpi-inv-count').innerText = bajoStock;
}

// Renderizado General de Tablas
function renderTables() {
    // 1. Citas
    document.getElementById('tabla-citas').innerHTML = citas.map((c, i) => `
        <tr>
            <td><strong>${c.fecha}</strong> <span class="badge badge-success">${c.hora}</span></td>
            <td>${c.cliente}</td>
            <td>${c.mascota}</td>
            <td>${c.servicio}</td>
            <td><button class="btn-danger-sm" onclick="deleteCita(${i})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>
    `).join('');

    // 2. Expedientes
    document.getElementById('tabla-expedientes').innerHTML = expedientes.map((e, i) => `
        <tr>
            <td><span class="badge badge-warning">${e.id}</span></td>
            <td><strong>${e.nombre}</strong></td>
            <td>${e.raza}</td>
            <td>${e.dueno}</td>
            <td>${e.diag}</td>
            <td><button class="btn-danger-sm" onclick="deleteExpediente(${i})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>
    `).join('');

    // 3. Inventario
    document.getElementById('tabla-inventario').innerHTML = inventario.map((inv, i) => {
        const isCritical = parseInt(inv.stock) < 10;
        return `
            <tr>
                <td><strong>${inv.codigo}</strong></td>
                <td>${inv.nombre}</td>
                <td>${inv.stock} unidades</td>
                <td><span class="badge ${isCritical ? 'badge-danger' : 'badge-success'}">${isCritical ? 'Bajo Stock' : 'Disponible'}</span></td>
                <td><button class="btn-danger-sm" onclick="deleteInventario(${i})"><i class="fa-solid fa-trash"></i></button></td>
            </tr>
        `;
    }).join('');

    updateKPIs();
    if (typeof renderChart === 'function') renderChart();
}

// --- SUBMIT HANDLERS (AGREGAR DATOS) ---

// Agregar Cita (Prevención de Traslapes)
document.getElementById('form-cita').addEventListener('submit', (e) => {
    e.preventDefault();
    const fecha = document.getElementById('cita-fecha').value;
    const hora = document.getElementById('cita-hora').value;

    const existe = citas.some(c => c.fecha === fecha && c.hora === hora);
    if (existe) {
        showToast('⚠️ Horario ocupado. Seleccione otra hora/fecha.', 'error');
        return;
    }

    citas.push({
        id: Date.now(),
        fecha, hora,
        cliente: document.getElementById('cita-cliente').value,
        mascota: document.getElementById('cita-mascota').value,
        servicio: document.getElementById('cita-servicio').value
    });

    localStorage.setItem('kpets_citas', JSON.stringify(citas));
    renderTables();
    showToast('✅ Cita agendada exitosamente.');
    e.target.reset();
});

// Agregar Expediente
document.getElementById('form-expediente').addEventListener('submit', (e) => {
    e.preventDefault();
    expedientes.push({
        id: document.getElementById('exp-id').value,
        nombre: document.getElementById('exp-nombre').value,
        raza: document.getElementById('exp-raza').value,
        dueno: document.getElementById('exp-dueno').value,
        diag: document.getElementById('exp-diag').value
    });

    localStorage.setItem('kpets_expedientes', JSON.stringify(expedientes));
    renderTables();
    showToast('✅ Expediente registrado correctamente.');
    e.target.reset();
});

// Agregar Inventario
document.getElementById('form-inventario').addEventListener('submit', (e) => {
    e.preventDefault();
    inventario.push({
        codigo: document.getElementById('inv-codigo').value,
        nombre: document.getElementById('inv-nombre').value,
        stock: parseInt(document.getElementById('inv-stock').value)
    });

    localStorage.setItem('kpets_inventario', JSON.stringify(inventario));
    renderTables();
    showToast('✅ Insumo registrado en la bodega.');
    e.target.reset();
});

// Registrar Triaje Rápido desde Modal
document.getElementById('form-triaje').addEventListener('submit', (e) => {
    e.preventDefault();
    const mascota = document.getElementById('triaje-mascota').value;
    const dueno = document.getElementById('triaje-dueno').value;
    const motivo = document.getElementById('triaje-motivo').value;

    // Crear cita de emergencia instantánea
    const hoy = new Date().toISOString().split('T')[0];
    citas.push({
        id: Date.now(),
        fecha: hoy,
        hora: 'URGENCIA',
        cliente: dueno,
        mascota: mascota,
        servicio: `EMERGENCIA: ${motivo}`
    });

    localStorage.setItem('kpets_citas', JSON.stringify(citas));
    renderTables();
    closeModal();
    showToast('🚨 Paciente ingresado por Urgencia.');
    e.target.reset();
});

// --- OPERACIONES DE ELIMINACIÓN ---
function deleteCita(index) {
    if (confirm('¿Eliminar cita programada?')) {
        citas.splice(index, 1);
        localStorage.setItem('kpets_citas', JSON.stringify(citas));
        renderTables();
        showToast('Cita eliminada.', 'error');
    }
}

function deleteExpediente(index) {
    if (confirm('¿Eliminar expediente clínico?')) {
        expedientes.splice(index, 1);
        localStorage.setItem('kpets_expedientes', JSON.stringify(expedientes));
        renderTables();
        showToast('Expediente eliminado.', 'error');
    }
}

function deleteInventario(index) {
    if (confirm('¿Eliminar este insumo?')) {
        inventario.splice(index, 1);
        localStorage.setItem('kpets_inventario', JSON.stringify(inventario));
        renderTables();
        showToast('Insumo eliminado.', 'error');
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    renderTables();
});