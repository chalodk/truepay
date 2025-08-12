# Diseño de la Arquitectura y Funcionalidades de la Aplicación

## 1. Arquitectura General del Sistema

La aplicación seguirá una arquitectura de tres capas (3-tier architecture) que separa claramente la presentación, la lógica de negocio y la gestión de datos. Esta arquitectura proporciona escalabilidad, mantenibilidad y flexibilidad para futuras expansiones.

### 1.1. Capa de Presentación (Frontend)

La capa de presentación será responsable de la interfaz de usuario y la experiencia del usuario. Estará construida con React y proporcionará una interfaz moderna, intuitiva y responsiva que funcione tanto en dispositivos de escritorio como móviles.

### 1.2. Capa de Lógica de Negocio (Backend)

Esta capa contendrá toda la lógica de cálculo y las reglas de negocio. Será implementada en Python usando Flask como framework web, proporcionando una API RESTful que procese las solicitudes del frontend y devuelva los resultados calculados.

### 1.3. Capa de Datos (Opcional para el prototipo)

Para el prototipo inicial, esta capa será mínima, posiblemente usando archivos JSON para almacenar configuraciones predeterminadas. En versiones futuras, podría expandirse para incluir una base de datos para almacenar historiales de cálculos, perfiles de trabajadores y configuraciones personalizadas.

## 2. Diseño Detallado de la Interfaz de Usuario (UI) y Experiencia de Usuario (UX)

### 2.1. Principios de Diseño

La interfaz seguirá principios de diseño moderno que prioricen la usabilidad y la claridad:

**Simplicidad y Claridad:** La interfaz será limpia y sin elementos innecesarios que puedan confundir al usuario. Cada elemento tendrá un propósito claro y será fácilmente identificable.

**Jerarquía Visual:** Se utilizará una jerarquía visual clara mediante el uso de tipografía, colores y espaciado para guiar al usuario a través del proceso de entrada de datos y visualización de resultados.

**Consistencia:** Todos los elementos de la interfaz seguirán patrones consistentes en términos de colores, tipografía, espaciado y comportamiento interactivo.

**Accesibilidad:** La interfaz será accesible para usuarios con diferentes capacidades, siguiendo las pautas WCAG 2.1 para garantizar que sea utilizable por la mayor cantidad de personas posible.

### 2.2. Estructura de la Interfaz

La interfaz se organizará en tres secciones principales:

#### 2.2.1. Sección de Entrada de Datos

Esta sección ocupará la parte izquierda o superior de la pantalla (dependiendo del tamaño del dispositivo) y contendrá un formulario organizado en grupos lógicos:

**Grupo 1: Información Básica del Trato**
- Campo para "Sueldo base vigente" con formato de moneda chilena
- Campo para "Precio del Trato" con validación numérica
- Campo para "Corte Mínimo" con indicador de unidad (plantas)

**Grupo 2: Costos Adicionales**
- Campo para "Colación" con valor predeterminado
- Campo para "Movilización" (opcional)
- Campo para "Desgaste de herramientas" (opcional)
- Campo para "Transporte"
- Campo para "EPP (Equipo de Protección Personal)"
- Campo para "Otros" (opcional)

**Grupo 3: Configuración Laboral**
- Selector para "Duración de la relación laboral" (Mayor a un mes / Menor a un mes) que afectará los cálculos de costos patronales

Cada campo tendrá:
- Etiquetas claras y descriptivas
- Indicadores de campos obligatorios vs opcionales
- Validación en tiempo real
- Tooltips con explicaciones adicionales cuando sea necesario
- Formato automático para campos monetarios

#### 2.2.2. Sección de Resultados

Esta sección mostrará los resultados calculados en tiempo real a medida que el usuario ingresa datos. Se organizará en tarjetas o paneles que reflejen la estructura del Excel original:

**Panel de Resumen Ejecutivo:**
- Valor Bruto del Trato
- Líquido al Trabajador por planta
- Costo Empresa por día
- Costo Empresa por planta
- Diferencia entre Trato Bruto y Costo Empresa (con indicador visual de porcentaje)

**Panel de Desglose Detallado:**
- Cálculos de Rendimiento por Trabajador
- Costos Patronales (con indicación de si aplican según la duración laboral)
- Costos de Logística
- Costos Totales

#### 2.2.3. Sección de Acciones

Esta sección contendrá botones para:
- Limpiar todos los campos
- Guardar configuración (para versiones futuras)
- Exportar resultados (PDF, Excel)
- Acceder a ayuda o documentación

### 2.3. Diseño Responsivo

La aplicación será completamente responsiva, adaptándose a diferentes tamaños de pantalla:

**Escritorio (>1024px):** Layout de dos columnas con entrada de datos a la izquierda y resultados a la derecha.

**Tablet (768px-1024px):** Layout de una columna con entrada de datos arriba y resultados abajo, con navegación por pestañas para facilitar el cambio entre secciones.

**Móvil (<768px):** Layout optimizado para móvil con navegación por pasos (wizard) que guíe al usuario a través del proceso de entrada de datos y luego muestre los resultados.

### 2.4. Elementos Interactivos y Microinteracciones

Para mejorar la experiencia del usuario, se incluirán varios elementos interactivos:

**Validación en Tiempo Real:** Los campos se validarán mientras el usuario escribe, mostrando indicadores visuales de estado (válido/inválido) y mensajes de error claros.

**Cálculo Automático:** Los resultados se actualizarán automáticamente cuando el usuario modifique cualquier campo de entrada, proporcionando feedback inmediato.

**Animaciones Suaves:** Transiciones suaves entre estados y animaciones sutiles para cambios en los resultados que ayuden a dirigir la atención del usuario.

**Estados de Hover y Focus:** Todos los elementos interactivos tendrán estados visuales claros para hover y focus, mejorando la navegación con teclado y la accesibilidad.

**Indicadores de Progreso:** Para cálculos complejos (aunque en este caso serán instantáneos), se incluirán indicadores de progreso para mantener al usuario informado.

## 3. Especificación de Funcionalidades de Entrada y Salida de Datos

### 3.1. Funcionalidades de Entrada

**Validación de Datos:**
- Validación de formato para campos monetarios
- Validación de rangos para valores numéricos
- Validación de campos obligatorios vs opcionales
- Mensajes de error claros y específicos

**Autocompletado y Sugerencias:**
- Valores predeterminados basados en estándares de la industria
- Sugerencias de valores comunes para campos como colación y transporte
- Memoria de valores utilizados anteriormente (para versiones futuras)

**Importación de Datos:**
- Capacidad de importar configuraciones desde archivos Excel (para versiones futuras)
- Plantillas predefinidas para diferentes tipos de trabajos o industrias

### 3.2. Funcionalidades de Salida

**Visualización de Resultados:**
- Resultados organizados en paneles claros y legibles
- Indicadores visuales para diferencias significativas o valores fuera de rango
- Gráficos simples para mostrar la distribución de costos

**Exportación de Datos:**
- Exportación a PDF con formato profesional
- Exportación a Excel manteniendo la estructura original
- Exportación a formatos de texto para integración con otros sistemas

**Comparación de Escenarios:**
- Capacidad de comparar diferentes configuraciones lado a lado (para versiones futuras)
- Análisis de sensibilidad para mostrar cómo los cambios en variables clave afectan los resultados

## 4. Diseño de la Base de Datos (Versiones Futuras)

Aunque el prototipo inicial no requerirá una base de datos compleja, es importante diseñar la estructura para futuras expansiones:

### 4.1. Entidades Principales

**Usuarios:** Información de los usuarios del sistema, incluyendo roles y permisos.

**Configuraciones:** Plantillas de configuración guardadas por los usuarios.

**Cálculos:** Historial de cálculos realizados con timestamps y parámetros utilizados.

**Trabajadores:** Perfiles de trabajadores con información relevante para los cálculos.

**Empresas:** Información de empresas o campos que utilizan el sistema.

### 4.2. Relaciones

Las entidades estarán relacionadas de manera que permitan:
- Un usuario puede tener múltiples configuraciones
- Una configuración puede generar múltiples cálculos
- Un trabajador puede estar asociado con múltiples cálculos
- Una empresa puede tener múltiples trabajadores y usuarios

## 5. Consideraciones de Seguridad y Rendimiento

### 5.1. Seguridad

**Validación del Lado del Servidor:** Toda validación de datos se realizará tanto en el frontend como en el backend para prevenir manipulación maliciosa.

**Sanitización de Entradas:** Todas las entradas del usuario serán sanitizadas para prevenir ataques de inyección.

**HTTPS:** Toda comunicación entre frontend y backend será encriptada usando HTTPS.

**Autenticación y Autorización:** Para versiones futuras, se implementará un sistema robusto de autenticación y autorización.

### 5.2. Rendimiento

**Cálculos Optimizados:** Los cálculos serán optimizados para ejecutarse de manera eficiente, aunque dado su naturaleza simple, esto no debería ser un problema.

**Caching:** Se implementará caching para configuraciones comunes y resultados frecuentemente solicitados.

**Compresión:** Todos los assets estáticos serán comprimidos para reducir los tiempos de carga.

**Lazy Loading:** Los componentes de la interfaz se cargarán de manera perezosa para mejorar los tiempos de carga inicial.

Este diseño proporciona una base sólida para el desarrollo de la aplicación, balanceando funcionalidad, usabilidad y escalabilidad. El siguiente paso será crear los prompts especializados para IA que puedan asistir en el desarrollo y uso de esta aplicación.