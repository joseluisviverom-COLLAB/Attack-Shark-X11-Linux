import { AttackSharkX11, logger } from './src/index.js';

const driver = new AttackSharkX11({ connectionMode: 0xfa60, delayMs: 1000 });

async function main() {
  try {
    await driver.open();
    logger.info("Conectado al receptor inalámbrico...");
    logger.info("MUEVE EL RATÓN CONSTANTEMENTE AHORA...");
    
    // Intentamos obtener el nivel con 10 segundos de margen
    const batteryStatus = await driver.getBatteryLevel(10000);
    logger.info(`¡LOGRADO! Nivel de batería: ${batteryStatus}%`);
    
  } catch (error) {
    logger.error("El ratón no respondió. Asegúrate de que el switch esté en 2.4G.");
  } finally {
    try { await driver.close(); } catch (e) {}
  }
}

main();
