/**
 * Archivo principal de orquestación del reporte
 */

import { normalize } from './data/loader.js';
import { totals, byCategory } from './logic/summary.js';
import { renderReport } from './format/text.js';

// Dataset de prueba en memoria (puedes modificarlo para pruebas)
const sampleData = [
    { categoria: 'alimentos', monto: 150000 },
    { categoria: 'tecnologia', monto: 250000 },
    { categoria: 'alimentos', monto: 130000 },
    { categoria: 'tecnologia', monto: 200000 },
    { categoria: 'servicios', monto: 150000 },
    // Puedes probar con casos especiales:
    // { categoria: '', monto: 50000 }, // Se convertirá a 'sin-categoría'
    // { categoria: null, monto: 75000 }, // Se convertirá a 'sin-categoría'
    // { monto: 30000 }, // Se convertirá a 'sin-categoría' (sin campo categoria)
];

/**
 * Función principal que orquesta la generación del reporte
 */
function generateReport(data) {
    try {
        console.log('🔧 Iniciando generación de reporte...\n');
        
        // 1. Normalización y validación
        const rows = normalize(data);
        console.log(`✓ Registros normalizados: ${rows.length}`);
        
        // 2. Cálculos de resumen
        const { total, avg } = totals(rows);
        console.log(`✓ Cálculos de totales completados`);
        
        // 3. Agrupación por categoría
        const byCat = byCategory(rows);
        console.log(`✓ Agrupación por categoría: ${Object.keys(byCat).length} categorías encontradas\n`);
        
        // 4. Metadatos del reporte
        const meta = {
            fecha: new Date().toISOString().slice(0, 10),
            registros: rows.length
        };
        
        // 5. Formateo del reporte
        const output = renderReport({ total, avg, byCat, meta });
        
        // 6. Salida a consola
        console.log(output);
        
        console.log('✅ Reporte generado exitosamente');
        
    } catch (err) {
        console.error('\n❌ Error al generar reporte:', err.message);
        console.error('💡 Solución: Verifica que los datos tengan la estructura correcta');
        process.exit(1);
    }
}

// Ejecutar con los datos de muestra
generateReport(sampleData);