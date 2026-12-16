## Día 1 - Rueda Libre JS v0.1

**Fecha:** 14/12/2026

**Rama:** feature/rl-js-setup

### que hice

hice el archivo main.js y lo conecte con las tres paginas de rueda libre utilizando script y defer como dice la guia

Declare las nueve tarifas de alquiler como constantes y calcule una cotización de dos bicicletas electricas por medio dia, obteniendo un total de $140.000

### Pruebas realizadas

use el live Server y las devltools del navegador para comprobar que js cargara correctamente

| Página | Estado |
|---|---|
| Inicio | 200 OK |
| Tarifas y rutas | 200 OK |
| Reservas | 200 OK |

### Dificultades

al principio me salio estado 304 debido a la cache del navegador. Lo solucione activando Disable cache y recargando las paginas, como david me explico unas semanas antes

### Aprendizaje

Aprendi a conectar javascript con HTML, declarar constantes, hacer calculos y utilizar templates para mostrar resultados en consola

## Día 2 

**Reto:** Cotizador con reglas del negocio.

**Rama:** feature/rl-cotizador-condicionales

### ¿Qué hice?

Convertí el cotizador de consola en un cotizador interactivo utilizando prompt y alert. Implementé condicionales para aplicar la promoción 2x1 en bicicletas urbanas los martes y el descuento del 20 % en bicicletas eléctricas de lunes a jueves.

Utilicé switch para seleccionar las tarifas y do...while para realizar varias cotizaciones sin recargar la página.

### Dificultades

El programa rechazaba palabras escritas sin tildes. Lo solucioné normalizando las entradas para aceptar palabras con o sin tildes, mayúsculas y espacios adicionales.

### Validaciones y pruebas

Preparé pruebas para comprobar las promociones, las tarifas normales y el manejo de cantidades inválidas.

### Aprendizaje

Aprendí a utilizar condicionales, switch, ciclos y validaciones para aplicar reglas de negocio en JavaScript.