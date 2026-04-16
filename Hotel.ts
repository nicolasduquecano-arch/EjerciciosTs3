type TipoHabitacion = "economica" | "estandar" | "suite";

interface Reserva {
  id: number;
  tipo: TipoHabitacion;
  noches: number;
  precio: number;
  descuento: number;
}

class Hotel {
  private reservas: Reserva[] = [];
  private id = 1;

  private precios = {
    economica: 80,
    estandar: 150,
    suite: 300
  };

  private getDescuento(noches: number): number {
    if (noches <= 2) return 0;
    if (noches <= 5) return 0.05;
    if (noches <= 10) return 0.1;
    return 0.15;
  }

  reservar(tipo: TipoHabitacion, noches: number) {
    if (!this.precios[tipo]) {
      console.log("Tipo inválido");
      return;
    }

    if (noches <= 0) {
      console.log("Error: Las noches deben ser mayor a 0");
      return;
    }

    const descuento = this.getDescuento(noches);
    const precio = this.precios[tipo] * noches * (1 - descuento);

    this.reservas.push({
      id: this.id++,
      tipo,
      noches,
      precio,
      descuento
    });
    console.log(`Reserva realizada: ${tipo} por ${noches} noche(s) → $${precio.toFixed(2)}`);
  }

  reporte() {
    // map: transformar cada reserva en texto formateado
    const resumen = this.reservas.map(r =>
      `${r.tipo} - ${r.noches} noches → $${r.precio}`
    );

    // reduce: sumar ingresos totales
    const ingresos = this.reservas.reduce((acc, r) => acc + r.precio, 0);

    const porTipo = ["economica", "estandar", "suite"].map(tipo => {
      // filter: obtener reservas por tipo + reduce: calcular total por tipo
      const total = this.reservas
        .filter(r => r.tipo === tipo)
        .reduce((acc, r) => acc + r.precio, 0);
      return `${tipo}: $${total}`;
    });

    return { resumen, ingresos, porTipo };
  }
}

const hotel = new Hotel();

while (true) {
  console.log("\n=== HOTEL ===");
  console.log("1. Reservar");
  console.log("2. Reporte");
  console.log("3. Salir");

  // op: opción del usuario en el menú
  const op = prompt("Opción: ");

  if (!op) {
    console.log("❌ Debes ingresar una opción");
    continue;
  }

  if (op === "1") {
    const tipoInput = prompt("Tipo (economica/estandar/suite): ");
    if (tipoInput === "economica" || tipoInput === "estandar" || tipoInput === "suite") {
      const noches = Number(prompt("Noches: "));
      if (!isNaN(noches)) {
        hotel.reservar(tipoInput, noches);
      } else {
        console.log("Error: Número de noches inválido");
      }
    } else {
      console.log("Error: Tipo de habitación no válido");
    }
  }
  else if (op === "2") {
    const r = hotel.reporte();
    r.resumen.forEach(x => console.log(x));
    console.log("Total:", r.ingresos);
    r.porTipo.forEach(x => console.log(x));
  }
  else if (op === "3") break;
  else console.log("❌ Opción no válida. Intenta con 1, 2 o 3");
}