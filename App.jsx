import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Calculator, DollarSign, Users, TrendingUp, Building2, Percent } from 'lucide-react'

function App() {
  const [formData, setFormData] = useState({
    sueldo_base_vigente: 529000,
    precio_trato: 400,
    rendimiento_promedio: 80,
    unidad_medida: 'Plantas',
    colacion: 1000,
    movilizacion: 0,
    desgaste_herramientas: 0,
    transporte: 4500,
    epp: 148,
    otros: 0,
    relacion_mayor_mes: true
  })

  const [resultados, setResultados] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const unidadesMedida = ['Plantas', 'Kg', 'Yema', 'Bandeja']

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'relacion_mayor_mes' ? value : parseFloat(value) || 0
    }))
  }

  const handleUnidadChange = (value) => {
    setFormData(prev => ({
      ...prev,
      unidad_medida: value
    }))
  }

  const calcularAcuerdo = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/.netlify/functions/calcular', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        setResultados(data.data)
      } else {
        setError(data.error || 'Error en el cálculo')
      }
    } catch (err) {
      setError('Error de conexión con el servidor')
    } finally {
      setLoading(false)
    }
  }

  const cargarConfiguracionDefecto = async () => {
    try {
      const response = await fetch('/.netlify/functions/configuracion-defecto')
      const data = await response.json()
      
      if (data.success) {
        setFormData(prev => ({ ...prev, ...data.data }))
      }
    } catch (err) {
      console.error('Error cargando configuración por defecto:', err)
    }
  }

  useEffect(() => {
    cargarConfiguracionDefecto()
  }, [])

  useEffect(() => {
    if (Object.values(formData).some(val => val !== 0 && val !== '')) {
      calcularAcuerdo()
    }
  }, [formData])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(value)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calculator className="h-6 w-6 text-blue-600" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              TruePay
            </h1>
          </div>
          <p className="text-center text-gray-600 text-sm md:text-base">
            Calculadora de Acuerdos Laborales
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Panel de Entrada - Mobile First */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-blue-600" />
                  Datos del Acuerdo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Información Básica */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                    Información Básica
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sueldo_base" className="text-sm font-medium">
                        Sueldo Base Vigente
                      </Label>
                      <Input
                        id="sueldo_base"
                        type="number"
                        value={formData.sueldo_base_vigente}
                        onChange={(e) => handleInputChange('sueldo_base_vigente', e.target.value)}
                        placeholder="529000"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="precio_trato" className="text-sm font-medium">
                        Precio del Trato
                      </Label>
                      <Input
                        id="precio_trato"
                        type="number"
                        value={formData.precio_trato}
                        onChange={(e) => handleInputChange('precio_trato', e.target.value)}
                        placeholder="400"
                        className="mt-1"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="rendimiento_promedio" className="text-sm font-medium">
                          Rendimiento Promedio
                        </Label>
                        <Input
                          id="rendimiento_promedio"
                          type="number"
                          value={formData.rendimiento_promedio}
                          onChange={(e) => handleInputChange('rendimiento_promedio', e.target.value)}
                          placeholder="80"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unidad_medida" className="text-sm font-medium">
                          Unidad de Medida
                        </Label>
                        <Select value={formData.unidad_medida} onValueChange={handleUnidadChange}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {unidadesMedida.map((unidad) => (
                              <SelectItem key={unidad} value={unidad}>
                                {unidad}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Costos Adicionales */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                    Costos Adicionales
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="colacion" className="text-sm font-medium">
                        Colación
                      </Label>
                      <Input
                        id="colacion"
                        type="number"
                        value={formData.colacion}
                        onChange={(e) => handleInputChange('colacion', e.target.value)}
                        placeholder="1000"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="movilizacion" className="text-sm font-medium">
                        Movilización
                      </Label>
                      <Input
                        id="movilizacion"
                        type="number"
                        value={formData.movilizacion}
                        onChange={(e) => handleInputChange('movilizacion', e.target.value)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="desgaste_herramientas" className="text-sm font-medium">
                        Desgaste de herramientas
                      </Label>
                      <Input
                        id="desgaste_herramientas"
                        type="number"
                        value={formData.desgaste_herramientas}
                        onChange={(e) => handleInputChange('desgaste_herramientas', e.target.value)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="transporte" className="text-sm font-medium">
                        Transporte
                      </Label>
                      <Input
                        id="transporte"
                        type="number"
                        value={formData.transporte}
                        onChange={(e) => handleInputChange('transporte', e.target.value)}
                        placeholder="4500"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="epp" className="text-sm font-medium">
                        EPP
                      </Label>
                      <Input
                        id="epp"
                        type="number"
                        value={formData.epp}
                        onChange={(e) => handleInputChange('epp', e.target.value)}
                        placeholder="148"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="otros" className="text-sm font-medium">
                        Otros
                      </Label>
                      <Input
                        id="otros"
                        type="number"
                        value={formData.otros}
                        onChange={(e) => handleInputChange('otros', e.target.value)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Configuración Laboral */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                    Configuración
                  </h3>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Switch
                      id="relacion_mayor_mes"
                      checked={formData.relacion_mayor_mes}
                      onCheckedChange={(checked) => handleInputChange('relacion_mayor_mes', checked)}
                    />
                    <Label htmlFor="relacion_mayor_mes" className="text-sm">
                      Relación laboral mayor a un mes
                    </Label>
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Panel de Resultados - Resumen Final */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Resumen Final
                </CardTitle>
              </CardHeader>
              <CardContent>
                {resultados ? (
                  <div className="space-y-4">
                    {/* Valores Calculados */}
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h4 className="font-semibold text-gray-800 mb-3">Valores Calculados</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Corte Mínimo:</span>
                          <span className="font-medium">{resultados.calculos_trabajador?.corte_minimo_calculado || 0} {formData.unidad_medida.toLowerCase()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sueldo Base Diario:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.sueldo_base_diario || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Trato Diario:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.trato_diario || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Semana Corrida (17%):</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.semana_corrida || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Gratificación:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.gratificacion || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sub-total imponible:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.subtotal_imponible || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Leyes Sociales:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.leyes_sociales || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Saldo líquido:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.saldo_liquido || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Colación:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.colacion || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Movilización:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.movilizacion || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Desgaste de herramientas:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.desgaste_herramientas || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sub-total líquido al trabajador:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.subtotal_liquido_trabajador || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Seguro de cesantía:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.seguro_cesantia || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">SIS:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.sis || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Accidentes de trabajo:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.accidentes_trabajo || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total costos patronales:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.total_costos_patronales || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Feriados:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.feriados || 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Total costos patronales:</span>
                          <span className="font-medium">{formatCurrency(resultados.calculos_trabajador?.total_costos_patronales || 0)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Resumen Principal - Como en la imagen */}
                    <div className="space-y-3">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-green-800">
                            Valor Bruto del Trato
                          </span>
                          <span className="text-lg font-bold text-green-600">
                            {formatCurrency(resultados.resumen_ejecutivo?.valor_bruto_trato || formData.precio_trato)}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-blue-800">
                            Líquido al Trabajador por {formData.unidad_medida.toLowerCase()}
                          </span>
                          <span className="text-lg font-bold text-blue-600">
                            {formatCurrency(resultados.resumen_ejecutivo?.liquido_trabajador_por_planta || 0)}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-orange-800">
                            Costo Empresa por día con trabajador de 80 {formData.unidad_medida.toLowerCase()}/día
                          </span>
                          <span className="text-lg font-bold text-orange-600">
                            {formatCurrency(resultados.resumen_ejecutivo?.costo_empresa_por_dia || 0)}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-purple-800">
                            Costo Empresa por {formData.unidad_medida.toLowerCase()}
                          </span>
                          <span className="text-lg font-bold text-purple-600">
                            {formatCurrency(resultados.resumen_ejecutivo?.costo_empresa_por_planta || 0)}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-indigo-800">
                            Diferencia entre el Trato Bruto y el costo empresa
                          </span>
                          <span className="text-lg font-bold text-indigo-600">
                            {(resultados.resumen_ejecutivo?.diferencia_porcentual || 0).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Notas explicativas */}
                
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {loading ? 'Calculando...' : 'Ingrese los datos para ver los resultados'}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App