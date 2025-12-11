/**
 * Módulo de normalización y validación de datos
 * 
 * @param {Array} data - Array de objetos con registros de ventas
 * @returns {Array} Array de registros normalizados y validados
 * @throws {Error} Si algún registro tiene un monto inválido
 */
export function normalize(data) {
    // Si el dataset está vacío, retornar array vacío
    if (!Array.isArray(data)) {
        throw new Error('El dataset debe ser un array');
    }
    
    if (data.length === 0) {
        console.log('⚠️  Dataset vacío. Se generará reporte con valores en cero.');
        return [];
    }
    
    return data.map((item, index) => {
        // Validar que sea un objeto
        if (typeof item !== 'object' || item === null) {
            throw new Error(`Registro en índice ${index}: debe ser un objeto`);
        }
        
        // Normalizar categoría
        let categoria = item.categoria;
        if (categoria === undefined || categoria === null) {
            categoria = 'sin-categoría';
        } else if (typeof categoria !== 'string') {
            categoria = String(categoria);
        }
        
        categoria = categoria.trim();
        if (categoria === '') {
            categoria = 'sin-categoría';
        }
        
        // Validar y normalizar monto
        const monto = item.monto;
        
        if (monto === undefined || monto === null) {
            throw new Error(`Registro en índice ${index}: campo 'monto' es requerido`);
        }
        
        // Convertir a número
        const montoNum = Number(monto);
        
        if (isNaN(montoNum)) {
            throw new Error(`Registro en índice ${index}: monto '${monto}' no es un número válido`);
        }
        
        if (montoNum < 0) {
            throw new Error(`Registro en índice ${index}: monto '${montoNum}' no puede ser negativo`);
        }
        
        return {
            categoria,
            monto: montoNum
        };
    });
}