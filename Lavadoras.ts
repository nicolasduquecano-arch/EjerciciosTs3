interface Lavadora {
  id: number;
  disponible: boolean;
}

interface Alquiler {
  id: number;
  lavadoraId: number;
  horas: number;
  precio: number;
}

class Lavanderia {
  private lavadoras: Lavadora[] = [
    { id: 1, disponible: true },
    { id: 2, disponible: true }
  ];

  private alquileres: Alquiler[] = [];
  private id = 1;

  private descuento(horas: number) {
    if (horas <= 2) return 0;
    if (horas <= 4) return 0.1;
    if (horas <= 8) return 0.2;
    return 0.3;
  }

  alquilar(horas: number) {
    if (horas <= 0) {
      console.log("Error: Las horas deben ser mayor a 0");
      return;
    }

    // find: buscar un elemento en el array
    const lavadora = this.lavadoras.find(l => l.disponible);

    if (!lavadora) {
      console.log("No hay disponibles");
      return;
    }

    lavadora.disponible = false;

    const precio = 2 * horas * (1 - this.descuento(horas));

    // push: agregar nuevo elemento al array
    this.alquileres.push({
      id: this.id++,
      lavadoraId: lavadora.id,
      horas,
      precio
    });
    console.log(`Alquiler realizado: Lavadora ${lavadora.id} por ${horas}h → $${precio.toFixed(2)}`);
  }

  devolver(id: number) {
    const lavadora = this.lavadoras.find(l => l.id === id);
    if (lavadora) {
      lavadora.disponible = true;
      console.log(`Lavadora ${id} devuelta exitosamente`);
    } else {
      console.log(`Error: Lavadora con ID ${id} no encontrada`);
    }
  }

  reporte() {
    // reduce: sumar/acumular valores
    const total = this.alquileres.reduce((a, x) => a + x.precio, 0);

    // filter: filtrar elementos que cumplen condición
    const disponibles = this.lavadoras.filter(l => l.disponible).length;

    return { total, disponibles };
  }
}

const lav = new Lavanderia();

while (true) {
  console.log("\n=== LAVANDERIA ===");
  console.log("1. Alquilar");
  console.log("2. Devolver");
  console.log("3. Reporte");
  console.log("4. Salir");

  // op: opción ingresada por el usuario
  const op = prompt("Opción: ");

  if (!op) {
    console.log("❌ Debes ingresar una opción");
    continue;
  }

  if (op === "1") {
    const h = Number(prompt("Horas: "));
    lav.alquilar(h);
  }
  else if (op === "2") {
    const id = Number(prompt("ID lavadora: "));
    lav.devolver(id);
  }
  else if (op === "3") {
    const r = lav.reporte();
    console.log("Total ganado:", r.total);
    console.log("Disponibles:", r.disponibles);
  }
  else if (op === "4") break;
  else console.log("❌ Opción no válida. Intenta con 1, 2, 3 o 4");
}