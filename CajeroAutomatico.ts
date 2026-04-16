interface Transaccion {
  id: number;
  tipo: "deposito" | "retiro";
  monto: number;
  fecha: Date;
  saldo: number;
}

interface Cuenta {
  titular: string;
  saldo: number;
  transacciones: Transaccion[];
}

class Cajero {
  private cuenta: Cuenta;
  private contadorId = 1;

  constructor(titular: string, saldoInicial: number) {
    this.cuenta = {
      titular,
      saldo: saldoInicial,
      transacciones: []
    };
  }

  consultarSaldo(): number {
    return this.cuenta.saldo;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("Error: El monto debe ser mayor a 0");
      return;
    }

    // this: accede a los datos de la clase
    this.cuenta.saldo += monto;

    // push: agregar nueva transacción al historial
    this.cuenta.transacciones.push({
      id: this.contadorId++,
      tipo: "deposito",
      monto,
      fecha: new Date(),
      saldo: this.cuenta.saldo
    });
  }

  retirar(monto: number): void {
    if (monto > this.cuenta.saldo) {
      console.log("Fondos insuficientes");
      return;
    }

    this.cuenta.saldo -= monto;

    // push: agregar registro de retiro
    this.cuenta.transacciones.push({
      id: this.contadorId++,
      tipo: "retiro",
      monto,
      fecha: new Date(),
      saldo: this.cuenta.saldo
    });
  }

  estadoCuenta() {
    // map: transformar cada transacción en texto
    const resumen = this.cuenta.transacciones.map(t =>
      `${t.tipo} - $${t.monto} → saldo: $${t.saldo}`
    );

    // filter + reduce: total depósitos
    const totalDepositos = this.cuenta.transacciones
      .filter(t => t.tipo === "deposito")
      .reduce((acc, t) => acc + t.monto, 0);

    // filter + reduce: total retiros
    const totalRetiros = this.cuenta.transacciones
      .filter(t => t.tipo === "retiro")
      .reduce((acc, t) => acc + t.monto, 0);

    return { resumen, totalDepositos, totalRetiros };
  }
}

// Menú interactivo
const cajero = new Cajero("Juan", 1000);

function mostrarMenu() {
  console.log("\n========== CAJERO AUTOMÁTICO ==========");
  console.log("1. Consultar saldo");
  console.log("2. Depositar");
  console.log("3. Retirar");
  console.log("4. Ver estado de cuenta");
  console.log("5. Salir");
  console.log("=====================================\n");
}

function procesarOpcion(opcion: string) {
  switch (opcion) {
    case "1":
      console.log(`Saldo actual: $${cajero.consultarSaldo()}`);
      break;

    case "2":
      const montoDeposito = prompt("¿Cuánto deseas depositar? $");
      if (montoDeposito && !isNaN(Number(montoDeposito)) && Number(montoDeposito) > 0) {
        cajero.depositar(Number(montoDeposito));
        console.log(` Depósito de $${montoDeposito} realizado exitosamente`);
      } else {
        console.log(" Monto inválido o menor o igual a 0");
      }
      break;

    case "3":
      const montoRetiro = prompt("¿Cuánto deseas retirar? $");
      if (montoRetiro && !isNaN(Number(montoRetiro)) && Number(montoRetiro) > 0) {
        cajero.retirar(Number(montoRetiro));
        console.log(` Retiro de $${montoRetiro} realizado exitosamente`);
      } else {
        console.log(" Monto inválido o menor o igual a 0");
      }
      break;

    case "4":
      const estado = cajero.estadoCuenta();
      console.log("\n📋 Estado de Cuenta:");
      console.log("Transacciones:");
      estado.resumen.forEach(t => console.log(`  - ${t}`));
      console.log(`Total Depósitos: $${estado.totalDepositos}`);
      console.log(`Total Retiros: $${estado.totalRetiros}`);
      console.log(`Saldo Final: $${cajero.consultarSaldo()}\n`);
      break;

    case "5":
      console.log(" ¡Gracias por usar el cajero automático!");
      break;

    default:
      console.log("Opción no válida. Intenta con 1, 2, 3, 4 o 5");
  }
}

// 🔥 LOOP CORREGIDO (aquí estaba el problema)
let continuar = true;
while (continuar) {
  mostrarMenu();

  const opcion = prompt("Selecciona una opción (1-5): ");

  // Validar opción vacía
  if (!opcion) {
    console.log("❌ Debes ingresar una opción");
    continue;
  }

  // Procesar opción
  procesarOpcion(opcion);

  // Salir si elige 5
  if (opcion === "5") {
    continuar = false;
  }
}