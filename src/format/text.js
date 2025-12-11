/**
 * Módulo de formateo de texto para el reporte
 */

// Formateador de moneda
const currencyFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

/**
 * Formatea un número como moneda
 * 
 * @param {number} amount - Monto a formatear
 * @returns {string} Monto formateado como moneda
 */
function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

/**
 * Construye el reporte completo como string
 * 
 * @param {Object} data - Datos para el reporte
 * @param {number} data.total - Total general
 * @param {number} data.avg - Promedio por registro
 * @param {Object} data.byCat - Totales por categoría
 * @param {Object} data.meta - Metadatos
 * @returns {string} Reporte formateado
 */
export function renderReport({ total, avg, byCat, meta }) {
    const { fecha, registros } = meta;
    
    let reporte = '';
    
    // Encabezado
    reporte += '=== REPORTE DE VENTAS ===\n';
    reporte += `Fecha de ejecución: ${fecha}\n`;
    reporte += `Registros procesados: ${registros}\n\n`;
    
    // Totales
    reporte += '**Totales:**\n\n';
    reporte += `- Total general: ${formatCurrency(total)}\n`;
    reporte += `- Promedio por registro: ${formatCurrency(avg)}\n\n`;
    
    // Por categoría (ordenado)
    reporte += '**Por categoría (desc):**\n\n';
    
    const categoriasOrdenadas = Object.entries(byCat)
        .sort(([, totalA], [, totalB]) => totalB - totalA);
    
    if (categoriasOrdenadas.length === 0) {
        reporte += '(No hay registros por categoría)\n';
    } else {
        categoriasOrdenadas.forEach(([categoria, totalCat], index) => {
            reporte += `${index + 1}) ${categoria}: ${formatCurrency(totalCat)}\n`;
        });
    }
    
    // Separador final
    reporte += '\n---\n';
    
    return reporte;
}