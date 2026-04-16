interface Cliente {
  turno: number;
}

class Banco {
  private fila: Cliente[] = [];
  private atendidos: Cliente[] = [];
  private turno = 1;

  llegar() {
    const cliente = { turno: this.turno++ };
    // push: agregar cliente a la fila
    this.fila.push(cliente);
    console.log(` Turno asignado: ${cliente.turno}`);
  }

  verFila() {
    if (this.fila.length === 0) {
      console.log(" No hay clientes en espera");
      return;
    }

    // map: transformar clientes a formato de texto
    const lista = this.fila.map(c => `Turno ${c.turno}`);
    console.log("Fila:", lista.join(" → "));
  }

  atender() {
    if (this.fila.length === 0) {
      console.log(" No hay clientes");
      return;
    }

    // shift: sacar el primer cliente de la fila (FIFO)
    const cliente = this.fila.shift()!;
    this.atendidos.push(cliente);

    console.log(` Atendiendo turno ${cliente.turno}`);
  }

  reporte() {
    console.log(`Clientes en espera: ${this.fila.length}`);
    console.log(`Clientes atendidos: ${this.atendidos.length}`);
  }
}

// ====== INTERFAZ ======
const banco = new Banco();

while (true) {
  console.log("\n=== BANCO ===");
  console.log("1. Llegar (tomar turno)");
  console.log("2. Ver fila");
  console.log("3. Atender");
  console.log("4. Reporte");
  console.log("5. Salir");

  // op: opción elegida por usuario
  const op = prompt("Opción: ");

  if (!op) {
    console.log("❌ Debes ingresar una opción");
    continue;
  }

  if (op === "1") banco.llegar();
  else if (op === "2") banco.verFila();
  else if (op === "3") banco.atender();
  else if (op === "4") banco.reporte();
  else if (op === "5") break;
  else console.log("❌ Opción no válida. Intenta con 1, 2, 3, 4 o 5");
}