// Datos de muestra para el modo demo.
// Se usan cuando la base de datos no responde, así la app se puede recorrer igual.

export const DEMO_SECTORS = [
  { id: "D", name: "D", color: "#eab308", x: 20, y: 20, width: 180, height: 80 },
  { id: "C", name: "C", color: "#22c55e", x: 220, y: 20, width: 180, height: 80 },
  { id: "B", name: "B", color: "#3b82f6", x: 420, y: 20, width: 160, height: 80 },
  { id: "A", name: "A", color: "#ef4444", x: 600, y: 20, width: 120, height: 320 },
  { id: "E", name: "E", color: "#a855f7", x: 220, y: 220, width: 280, height: 120 },
]

const p = (
  codigo: string,
  name: string,
  sector_id: string,
  quantity: number,
  format: string,
  type: string,
  min_stock: number,
) => ({
  codigo,
  name,
  sector_id,
  quantity,
  format,
  type,
  min_stock,
  monthly_demand: min_stock,
  total_demand: min_stock * 12,
})

export const DEMO_PRODUCTS = [
  // Sector A: frutos secos
  p("116", "Almendras Peladas 500gr", "A", 45, "500gr", "frutos-secos", 30),
  p("117", "Almendras Peladas 1kg", "A", 12, "1kg", "frutos-secos", 25),
  p("500", "Nueces Mariposa 1kg", "A", 8, "1kg", "frutos-secos", 20),
  p("501", "Nueces Mariposa 250gr", "A", 60, "250gr", "frutos-secos", 35),
  p("120", "Castañas de Cajú 250gr", "A", 22, "250gr", "frutos-secos", 30),
  p("121", "Pistachos Tostados 250gr", "A", 5, "250gr", "frutos-secos", 15),
  p("122", "Avellanas 500gr", "A", 18, "500gr", "frutos-secos", 15),

  // Sector B: semillas
  p("218", "Mix de Semillas 250gr", "B", 28, "250gr", "semillas", 40),
  p("219", "Chía 500gr", "B", 75, "500gr", "semillas", 30),
  p("220", "Lino Dorado 500gr", "B", 0, "500gr", "semillas", 20),
  p("221", "Semillas de Girasol 1kg", "B", 34, "1kg", "semillas", 20),
  p("222", "Sésamo Integral 250gr", "B", 14, "250gr", "semillas", 15),

  // Sector C: frutas secas
  p("310", "Pasas de Uva 500gr", "C", 50, "500gr", "frutas-secas", 25),
  p("311", "Arándanos Deshidratados 200gr", "C", 9, "200gr", "frutas-secas", 20),
  p("312", "Dátiles sin Carozo 250gr", "C", 16, "250gr", "frutas-secas", 15),
  p("313", "Ciruelas sin Carozo 500gr", "C", 40, "500gr", "frutas-secas", 18),

  // Sector D: cereales y harinas
  p("405", "Avena Arrollada 1kg", "D", 90, "1kg", "cereales", 40),
  p("406", "Granola Clásica 500gr", "D", 11, "500gr", "cereales", 30),
  p("407", "Harina de Almendras 500gr", "D", 6, "500gr", "harinas", 12),
  p("408", "Harina Integral 1kg", "D", 55, "1kg", "harinas", 20),

  // Sector E: legumbres y especias
  p("610", "Lentejas 1kg", "E", 70, "1kg", "legumbres", 25),
  p("611", "Garbanzos 1kg", "E", 19, "1kg", "legumbres", 25),
  p("612", "Cúrcuma Molida 100gr", "E", 42, "100gr", "especias", 15),
  p("613", "Pimentón Dulce 100gr", "E", 3, "100gr", "especias", 15),
]
