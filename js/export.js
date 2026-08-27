// Exportador directo de datos a un archivo .CSV descargable
function exportCSV() {
    const citas = JSON.parse(localStorage.getItem('kpets_citas')) || [];
    let csvContent = "data:text/csv;charset=utf-8,Fecha,Hora,Cliente,Mascota,Servicio\n";

    citas.forEach(c => {
        csvContent += `${c.fecha},${c.hora},${c.cliente},${c.mascota},${c.servicio}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Reporte_KPETS_Citas.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}