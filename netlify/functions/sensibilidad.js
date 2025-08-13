exports.handler = async (event, context) => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        error: 'Method not allowed'
      })
    };
  }

  try {
    const datos = JSON.parse(event.body);
    
    if (!datos || !datos.datos_base || !datos.variable) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          success: false,
          error: 'Datos incompletos para análisis de sensibilidad'
        })
      };
    }

    const datosBase = datos.datos_base;
    const variable = datos.variable;
    const porcentajes = datos.porcentajes || [-10, -5, 0, 5, 10];
    
    const resultado = analizarSensibilidad(datosBase, variable, porcentajes);
    
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        data: resultado
      })
    };
    
  } catch (error) {
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        error: `Error en análisis de sensibilidad: ${error.message}`
      })
    };
  }
};

// Import the calculator logic (we'll need to extract it to a shared module)
function analizarSensibilidad(datosBase, variable, porcentajesCambio) {
  const resultadosSensibilidad = {};
  
  for (const porcentaje of porcentajesCambio) {
    // Create copy of base data
    const datosPrueba = { ...datosBase };
    
    // Apply percentage change
    const valorOriginal = datosPrueba[variable];
    datosPrueba[variable] = valorOriginal * (1 + porcentaje / 100);
    
    // Calculate with new data
    try {
      const resultado = calcularAcuerdoCompleto(datosPrueba);
      const porcentajeKey = porcentaje >= 0 ? `+${porcentaje}%` : `${porcentaje}%`;
      
      resultadosSensibilidad[porcentajeKey] = {
        valor_variable: datosPrueba[variable],
        diferencia_porcentual: resultado.resumen_ejecutivo.diferencia_porcentual,
        costo_por_planta: resultado.resumen_ejecutivo.costo_empresa_por_planta
      };
    } catch (error) {
      const porcentajeKey = porcentaje >= 0 ? `+${porcentaje}%` : `${porcentaje}%`;
      resultadosSensibilidad[porcentajeKey] = {
        error: error.message
      };
    }
  }
  
  return resultadosSensibilidad;
}

// Calculator logic (copied from calcular.js - in production you'd want to extract this to a shared module)
function calcularAcuerdoCompleto(datosEntrada) {
  // Fixed percentages according to Chilean legislation
  const PORCENTAJE_SEMANA_CORRIDA = 0.17;
  const PORCENTAJE_LEYES_SOCIALES = 0.1844;
  const PORCENTAJE_SEGURO_CESANTIA = 0.03;
  const PORCENTAJE_SIS = 0.0178;
  const PORCENTAJE_ACCIDENTES_TRABAJO = 0.0163;
  const PORCENTAJE_FERIADO_PROPORCIONAL = 0.0583;
  const PORCENTAJE_MES_PROPORCIONAL = 0.0833;
  const DIAS_MES = 30;

  // Validate input data
  validarDatosEntrada(datosEntrada);
  
  // Extract input values
  const sueldoBaseMensual = datosEntrada.sueldo_base_vigente || 0;
  const precioTrato = datosEntrada.precio_trato || 0;
  const rendimientoPromedio = datosEntrada.rendimiento_promedio || 80;
  const unidadMedida = datosEntrada.unidad_medida || 'Plantas';
  const colacion = datosEntrada.colacion || 0;
  const movilizacion = datosEntrada.movilizacion || 0;
  const desgasteHerramientas = datosEntrada.desgaste_herramientas || 0;
  const transporte = datosEntrada.transporte || 0;
  const epp = datosEntrada.epp || 0;
  const otros = datosEntrada.otros || 0;
  const relacionMayorMes = datosEntrada.relacion_mayor_mes !== false;

  // Step-by-step calculations following Excel exactly
  const sueldoBaseDiario = Math.ceil(sueldoBaseMensual / DIAS_MES);
  
  // Minimum cut calculated = Base Salary / Deal Price, rounded
  const corteMinimoCalculado = precioTrato > 0 ? Math.round(sueldoBaseDiario / precioTrato) : 0;
  
  // Deal = (Performance - Minimum Cut) * Deal Price
  const tratoDiario = Math.round((rendimientoPromedio - corteMinimoCalculado) * precioTrato);
  
  // Week runner: 17%
  const semanaCorrida = Math.round((sueldoBaseDiario + tratoDiario) * PORCENTAJE_SEMANA_CORRIDA);
  
  // Bonus: 25% of base salary only
  const gratificacion = Math.round(sueldoBaseDiario * 0.25);
  
  // Taxable subtotal = Base Salary + Deal + Week Runner + Bonus
  const subtotalImponible = Math.round(sueldoBaseDiario + tratoDiario + semanaCorrida + gratificacion);
  
  // Approximate social laws: 18.44% of taxable subtotal
  const leyesSociales = Math.round(subtotalImponible * PORCENTAJE_LEYES_SOCIALES);
  
  // Net balance = Taxable Subtotal - Social Laws
  const saldoLiquido = Math.round(subtotalImponible - leyesSociales);
  
  // Net subtotal to worker
  const subtotalLiquidoTrabajador = Math.round(saldoLiquido + colacion + movilizacion + desgasteHerramientas);
  
  // Net per plant
  const liquidoPorPlanta = rendimientoPromedio > 0 ? Math.round(subtotalLiquidoTrabajador / rendimientoPromedio) : 0;
  
  // Employer costs (only if relationship > 1 month)
  const costosPatronales = calcularCostosPatronales(subtotalImponible, relacionMayorMes);
  
  // Logistics costs
  const costosLogistica = transporte + colacion + epp + otros;
  
  // Labor cost per worker = Taxable Subtotal + Employer Costs + Logistics Costs
  const costoLaboralTrabajador = subtotalImponible + costosPatronales.total + costosLogistica;
  
  // Cost per plant = Labor Cost / Performance
  const costoPorPlanta = rendimientoPromedio > 0 ? costoLaboralTrabajador / rendimientoPromedio : 0;
  
  // Difference between gross deal and company cost
  const diferenciaAbsoluta = costoPorPlanta - precioTrato;
  const diferenciaPorcentual = precioTrato > 0 ? (diferenciaAbsoluta / precioTrato) * 100 : 0;

  // Compile results
  const resultados = {
    entradas: {
      ...datosEntrada,
      unidad_medida: unidadMedida
    },
    calculos_trabajador: {
      sueldo_base_diario: Math.round(sueldoBaseDiario),
      corte_minimo_calculado: Math.round(corteMinimoCalculado),
      trato_diario: Math.round(tratoDiario),
      semana_corrida: Math.round(semanaCorrida),
      gratificacion: Math.round(gratificacion),
      subtotal_imponible: Math.round(subtotalImponible),
      leyes_sociales: Math.round(leyesSociales),
      saldo_liquido: Math.round(saldoLiquido),
      colacion: colacion,
      movilizacion: movilizacion,
      desgaste_herramientas: desgasteHerramientas,
      subtotal_liquido_trabajador: Math.round(subtotalLiquidoTrabajador),
      liquido_por_planta: Math.round(liquidoPorPlanta),
      seguro_cesantia: costosPatronales.seguro_cesantia,
      sis: costosPatronales.sis,
      accidentes_trabajo: costosPatronales.accidentes_trabajo,
      feriado_proporcional: costosPatronales.feriado_proporcional,
      mes_proporcional: costosPatronales.mes_proporcional,
      total_costos_patronales: costosPatronales.total
    },
    costos_patronales: costosPatronales,
    costos_logistica: {
      transporte: transporte,
      colacion: colacion,
      epp: epp,
      otros: otros,
      total: Math.round(costosLogistica)
    },
    costos_totales: {
      costo_laboral_trabajador: Math.round(costoLaboralTrabajador),
      costo_por_planta: Math.round(costoPorPlanta)
    },
    resumen_ejecutivo: {
      valor_bruto_trato: precioTrato,
      liquido_trabajador_por_planta: Math.round(liquidoPorPlanta),
      costo_empresa_por_dia: Math.round(costoLaboralTrabajador),
      costo_empresa_por_planta: Math.round(costoPorPlanta),
      diferencia_porcentual: Math.round(diferenciaPorcentual * 10) / 10,
      diferencia_absoluta: Math.round(diferenciaAbsoluta),
      unidad_medida: unidadMedida,
      rendimiento_promedio: rendimientoPromedio
    }
  };

  return resultados;
}

function validarDatosEntrada(datos) {
  const camposRequeridos = ['sueldo_base_vigente', 'precio_trato', 'rendimiento_promedio'];
  
  for (const campo of camposRequeridos) {
    if (!(campo in datos) || datos[campo] === null || datos[campo] === undefined) {
      throw new Error(`Campo requerido faltante: ${campo}`);
    }
    
    if (typeof datos[campo] !== 'number' || datos[campo] < 0) {
      throw new Error(`Campo ${campo} debe ser un número positivo`);
    }
  }
}

function calcularCostosPatronales(subtotalImponible, relacionMayorMes) {
  const PORCENTAJE_SEGURO_CESANTIA = 0.03;
  const PORCENTAJE_SIS = 0.0178;
  const PORCENTAJE_ACCIDENTES_TRABAJO = 0.0163;
  const PORCENTAJE_FERIADO_PROPORCIONAL = 0.0583;
  const PORCENTAJE_MES_PROPORCIONAL = 0.0833;

  if (!relacionMayorMes) {
    // For relationships less than a month, only some costs apply
    const seguroCesantia = subtotalImponible * PORCENTAJE_SEGURO_CESANTIA;
    const sis = subtotalImponible * PORCENTAJE_SIS;
    const accidentesTrabajo = subtotalImponible * PORCENTAJE_ACCIDENTES_TRABAJO;
    
    return {
      seguro_cesantia: Math.round(seguroCesantia * 100) / 100,
      sis: Math.round(sis * 100) / 100,
      accidentes_trabajo: Math.round(accidentesTrabajo * 100) / 100,
      feriado_proporcional: 0,
      mes_proporcional: 0,
      total: Math.round((seguroCesantia + sis + accidentesTrabajo) * 100) / 100
    };
  } else {
    // For relationships greater than a month, all costs apply
    const seguroCesantia = subtotalImponible * PORCENTAJE_SEGURO_CESANTIA;
    const sis = subtotalImponible * PORCENTAJE_SIS;
    const accidentesTrabajo = subtotalImponible * PORCENTAJE_ACCIDENTES_TRABAJO;
    const feriadoProporcional = subtotalImponible * PORCENTAJE_FERIADO_PROPORCIONAL;
    const mesProporcional = subtotalImponible * PORCENTAJE_MES_PROPORCIONAL;
    
    const total = seguroCesantia + sis + accidentesTrabajo + feriadoProporcional + mesProporcional;
    
    return {
      seguro_cesantia: Math.round(seguroCesantia * 100) / 100,
      sis: Math.round(sis * 100) / 100,
      accidentes_trabajo: Math.round(accidentesTrabajo * 100) / 100,
      feriado_proporcional: Math.round(feriadoProporcional * 100) / 100,
      mes_proporcional: Math.round(mesProporcional * 100) / 100,
      total: Math.round(total * 100) / 100
    };
  }
}