# 🌱 TruePay - Calculadora de Acuerdos Laborales

Una aplicación moderna para calcular acuerdos laborales en el sector agrícola colombiano, con enfoque en pagos por producción ("trato").

## ✨ Características

- **UI Moderna y Minimalista**: Diseño limpio y profesional optimizado para móvil
- **Cálculos Automáticos**: Algoritmos precisos basados en la legislación laboral colombiana
- **Selector de Unidades**: Soporte para Plantas, Kg, Yema y Bandeja
- **Resumen Ejecutivo**: Visualización clara de costos y márgenes
- **Responsive Design**: Funciona perfectamente en dispositivos móviles y desktop
- **Cálculo en Tiempo Real**: Los resultados se actualizan automáticamente

## 🏗️ Arquitectura

### Frontend
- **React 18** con **Vite**
- **Tailwind CSS** para estilos
- **Radix UI** para componentes accesibles
- **Lucide React** para iconos
- **TypeScript** para type safety

### Backend
- **Flask** (Python) para la API
- **CORS** habilitado para comunicación frontend-backend
- **Algoritmos de cálculo** basados en análisis de Excel

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+ 
- Python 3.8+
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd TruePay
```

### 2. Instalar dependencias del frontend
```bash
npm install
```

### 3. Instalar dependencias del backend
```bash
pip install -r requirements.txt
```

### 4. Ejecutar el desarrollo

**Terminal 1 - Backend:**
```bash
python3 main.py
```
El backend estará disponible en: http://localhost:8000

**Terminal 2 - Frontend:**
```bash
npm run dev
```
El frontend estará disponible en: http://localhost:5174

## 📊 Funcionalidades

### Cálculos Implementados
- **Sueldo Base Diario**: Conversión de sueldo mensual a diario
- **Trato Diario**: Cálculo basado en rendimiento promedio (80 unidades)
- **Semana Corrida**: 17% sobre base imponible
- **Gratificación**: 25% para relaciones > 1 mes
- **Leyes Sociales**: 18.44% de descuento al trabajador
- **Costos Patronales**: Seguro cesantía, SIS, accidentes, etc.
- **Costos Logística**: Transporte, colación, EPP, otros

### Resumen Ejecutivo
- Valor Bruto del Trato
- Líquido al Trabajador por unidad
- Costo Empresa por día
- Costo Empresa por unidad
- Diferencia porcentual (margen)

## 🎨 UI/UX

### Diseño Mobile-First
- Interfaz optimizada para dispositivos móviles
- Grid responsivo (1 columna móvil, 2 desktop)
- Inputs touch-friendly
- Navegación simplificada

### Componentes Modernos
- Cards sin bordes con sombras suaves
- Gradientes sutiles
- Animaciones suaves
- Estados de carga y error
- Selector de unidades intuitivo

## 🔧 API Endpoints

### POST `/api/calcular`
Calcula el acuerdo laboral completo.

**Body:**
```json
{
  "sueldo_base_vigente": 529000,
  "precio_trato": 400,
  "corte_minimo": 44,
  "unidad_medida": "Plantas",
  "colacion": 1000,
  "transporte": 4500,
  "epp": 148,
  "relacion_mayor_mes": true
}
```

### GET `/api/configuracion-defecto`
Retorna la configuración por defecto.

### POST `/api/sensibilidad`
Análisis de sensibilidad para variables específicas.

## 📱 Uso

1. **Ingresar Datos Básicos**:
   - Sueldo base vigente
   - Precio del trato
   - Corte mínimo
   - Unidad de medida

2. **Configurar Costos Adicionales**:
   - Colación
   - Transporte
   - EPP
   - Movilización

3. **Ver Resultados**:
   - Los cálculos se actualizan automáticamente
   - Resumen ejecutivo con colores distintivos
   - Notas explicativas detalladas

## 🧮 Fórmulas de Cálculo

### Porcentajes Fijos (Legislación Colombiana)
- **Semana Corrida**: 17%
- **Leyes Sociales**: 18.44%
- **Seguro Cesantía**: 3%
- **SIS**: 1.78%
- **Accidentes Trabajo**: 1.63%
- **Feriado Proporcional**: 1.75%
- **Mes Proporcional**: 2.5%

### Rendimiento Promedio
- **Estándar**: 80 unidades/día
- **Configurable**: A través del backend

## 🛠️ Desarrollo

### Estructura del Proyecto
```
TruePay/
├── src/
│   ├── components/ui/     # Componentes UI reutilizables
│   └── lib/              # Utilidades
├── calculadora.py        # Lógica de cálculo
├── main.py              # Servidor Flask
├── App.jsx              # Componente principal
├── package.json         # Dependencias frontend
└── requirements.txt     # Dependencias backend
```

### Scripts Disponibles
```bash
npm run dev          # Desarrollo frontend
npm run build        # Build producción
npm run preview      # Preview build
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto, contacta al equipo de desarrollo.

---

**TruePay** - Calculando el futuro de los acuerdos laborales agrícolas 🌾 