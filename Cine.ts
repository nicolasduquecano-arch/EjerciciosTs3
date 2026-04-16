interface Pelicula {
  id: number;
  titulo: string;
  horarios: string[];
}

interface Venta {
  peliculaId: number;
  horario: string;
  cantidad: number;
  total: number;
}

class Cine {
  private peliculas: Pelicula[] = [
    { id: 1, titulo: "Avengers", horarios: ["18:00", "21:00"] },
    { id: 2, titulo: "Mario Bros", horarios: ["17:00", "20:00"] },
    { id: 3, titulo: "Batman", horarios: ["19:00"] }
  ];

  private ventas: Venta[] = [];

  private precios = {
    1: { tipo: "Adulto", precio: 10 },
    2: { tipo: "Estudiante", precio: 7 },
    3: { tipo: "Niño", precio: 5 }
  };

  mostrarPeliculas() {
    // this: accede a los datos de la clase
    this.peliculas.forEach(p => {
      console.log(`${p.id}. ${p.titulo}`);
    });
  }

  mostrarHorarios(id: number) {
    const peli = this.peliculas.find(p => p.id === id);
    if (!peli) return;

    peli.horarios.forEach((h, i) => {
      console.log(`${i + 1}. ${h}`);
    });
  }

  vender() {
    console.log("\n Películas:");
    this.mostrarPeliculas();

    const id = Number(prompt("Seleccione película: "));
    const peli = this.peliculas.find(p => p.id === id);

    if (!peli) {
      console.log(" Película inválida");
      return;
    }

    console.log("\n Horarios:");
    this.mostrarHorarios(id);
    const hIndex = Number(prompt("Seleccione horario: ")) - 1;

    const horario = peli.horarios[hIndex];
    if (!horario) {
      console.log(" Horario inválido");
      return;
    }

    console.log("\n Tipos:");
    console.log("1. Adulto ($10)");
    console.log("2. Estudiante ($7)");
    console.log("3. Niño ($5)");

    const tipo = Number(prompt("Seleccione tipo: "));
    const precio = this.precios[tipo as keyof typeof this.precios]?.precio;

    if (!precio) {
      console.log(" Tipo inválido");
      return;
    }

    const cantidad = Number(prompt("Cantidad: "));
    if (isNaN(cantidad) || cantidad <= 0) {
      console.log(" Cantidad inválida o menor o igual a 0");
      return;
    }

    const total = precio * cantidad;

    this.ventas.push({ peliculaId: id, horario, cantidad, total });

    console.log(` Venta realizada → ${cantidad} boleta(s) → Total: $${total}`);
  }

  reporte() {
    if (this.ventas.length === 0) {
      console.log("No hay ventas registradas aún");
      return;
    }

    const total = this.ventas.reduce((acc, v) => acc + v.total, 0);

    console.log("\n Ventas:");
    // map: transformar cada elemento del array
    this.ventas.map(v =>
      console.log(`Película ${v.peliculaId} - ${v.horario} → $${v.total}`)
    );

    // reduce: acumular ingresos totales
    console.log("Total ingresos:", total);
  }
}

// ===== INTERFAZ =====
const cine = new Cine();

let continuar = true;

while (continuar) {
  console.log("\n=== CINE ===");
  console.log("1. Vender boletas");
  console.log("2. Ver reporte");
  console.log("3. Salir");

  const op = prompt("Opción: ");

  //  VALIDACIÓN NUEVA
  if (!op) {
    console.log("❌ Debes ingresar una opción");
    continue;
  }

  if (op === "1") {
    cine.vender();
  } else if (op === "2") {
    cine.reporte();
  } else if (op === "3") {
    console.log("Saliendo del sistema...");
    continuar = false;
  } else {
    console.log("❌ Opción no válida. Intenta con 1, 2 o 3");
  }
}