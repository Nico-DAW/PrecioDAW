# Calculadora de Precios e Impuestos

Proyecto mínimo en JavaScript con funciones auxiliares para calcular importes con impuestos y descuentos.

## Requisitos

- Node.js
- npm

## Instalación
1. Instalación de Node y npm: 
   ```bash
   sudo apt install -y nodejs npm
   ```

2. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd ProyectoPrecios
   ```

3. En la raíz del proyecto instalar dependencias. El proyecto requiere documentar. En este caso lo haremos con JSDoc:
   ```bash
   npm init -y
   npm install --save-dev jsdoc
   npx jsdoc src/precios.js -d docs
   ```

## Uso 

Importar las funciones desde src/precios.js. Ejemplo:
   ```javascript 
   const { calcularConImpuestos, aplicarDescuento } = require('./src/precios');
   ```


