# 📦 Gestión de Depósito

Es una web para no volverse loco buscando cosas en el depósito. Tenés un plano con los sectores, buscás un producto y te dice dónde está y cuánto stock queda. Además te avisa qué hay que reponer o envasar antes de que se termine.

👉 **Probala acá:** https://gestion-deposito.vercel.app

> 💡 Si la base de datos no está conectada, la app arranca en **modo demo** con productos de ejemplo de una dietética (frutos secos, semillas, legumbres...). Se puede recorrer todo, pero los cambios no se guardan y la importación por CSV no está disponible. Los datos de muestra están en `app/data/demoData.ts`.

## Capturas

| Plano del depósito | Productos a envasar |
|---|---|
| ![Plano del depósito](docs/capturas/plano.png) | ![Productos a envasar](docs/capturas/envasar.png) |
| **Búsqueda de productos** | **Gestión de productos** |
| ![Búsqueda de productos](docs/capturas/busqueda.png) | ![Gestión de productos](docs/capturas/productos.png) |

## ¿Qué se puede hacer?

- **Plano del depósito**: ves los sectores en un mapa, tocás uno y te muestra qué productos tiene y cuáles están con stock bajo.
- **Buscar productos** por nombre, filtrar por tipo, formato o nivel de stock, y ver en qué sector están.
- **Actualizar el stock con un CSV**: subís el archivo que exportás del sistema (código + stock) y se actualiza todo de una. Al final te dice cuántos se procesaron, cuántos se actualizaron y cuáles no encontró.
- **Productos a envasar**: arma la lista de lo que está por debajo del mínimo, ordenada por lo que más falta. Cada uno se puede marcar como *en proceso* o *completado*.
- **Gestión de productos**: alta, edición y asignación de sector.

## ¿Con qué está hecho?

- **Next.js + React**, con **Tailwind** y componentes de **shadcn/ui**
- **MongoDB Atlas** como base de datos, usando las API Routes de Next
- Deploy en **Vercel**

## Correrla en tu compu

```bash
npm install
npm run dev
```

Necesitás un archivo `.env.local` con la conexión a MongoDB:

```
MONGODB_URI=mongodb+srv://usuario:contraseña@tu-cluster.mongodb.net/warehouse_management
```

Y abrís http://localhost:3000.

## Formato del CSV de stock

Separado por comas y con encabezados. Las columnas que importan son `CODIGO` y `STOCK`:

```
CODIGO,DESCRIPCION,PRECIO,COSTO,GANANCIA,MARGEN,STOCK
218,Mix de Semillas 250gr,850,400,450,52.94,28
116,Almendras Peladas 500gr,1200,600,600,50.00,45
```
