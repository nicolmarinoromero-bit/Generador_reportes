/**
 * Módulo de lógica de resumen y cálculos
 */

/**
 * Calcula totales generales y promedio
 * 
 * @param {Array} rows - Array de registros normalizados
 * @returns {Object} Objeto con total y promedio
 */
export function totals(rows) {
    if (!Array.isArray(rows)) {
        throw new Error('Se requiere un array de registros');
    }
    
    if (rows.length === 0) {
        return {
            total: 0,
            avg: 0
        };
    }
    
    const total = rows.reduce((sum, row) => sum + row.monto, 0);
    const avg = total / rows.length;
    
    return {
        total,
        avg
    };
}

/**
 * Agrupa registros por categoría y calcula total por categoría
 * 
 * @param {Array} rows - Array de registros normalizados
 * @returns {Object} Objeto con categorías como keys y totales como valores
 */
export function byCategory(rows) {
    if (!Array.isArray(rows)) {
        throw new Error('Se requiere un array de registros');
    }
    
    // Crear objeto para agrupar por categoría
    const categorias = {};
    
    rows.forEach(row => {
        const { categoria, monto } = row;
        
        if (!categorias[categoria]) {
            categorias[categoria] = 0;
        }
        
        categorias[categoria] += monto;
    });
    
    return categorias;
}

/**
 * Ordena categorías por total descendente (función auxiliar)
 * 
 * @param {Object} categorias - Objeto con categorías y totales
 * @returns {Array} Array de [categoria, total] ordenado descendente
 */
export function sortCategories(categorias) {
    return Object.entries(categorias)
        .sort(([, totalA], [, totalB]) => totalB - totalA);
}