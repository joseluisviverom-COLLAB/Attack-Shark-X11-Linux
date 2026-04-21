Monitor de Batería Attack Shark X11 para Linux 🖱️🔋
Este es un driver ligero desarrollado en TypeScript y Bash para solucionar la falta de soporte oficial en Linux del ratón Attack Shark X11. Permite consultar el nivel de batería en tiempo real mediante notificaciones nativas del sistema.

🚀 Características
Lectura Directa: Comunicación con el hardware mediante el bus USB.

Notificaciones Nativas: Integración con libnotify para mostrar alertas visuales.

Ligero: Consumo de recursos prácticamente nulo.

Compatible: Probado en Nobara, Pop!_OS y distribuciones basadas en Debian/Arch.

🛠️ Requisitos Previos
Antes de instalar, asegúrate de tener las siguientes dependencias:

Node.js & npm (Entorno de ejecución)

tsx (Para ejecutar TypeScript directamente): npm install -g tsx

libnotify (Para las notificaciones):

En Pop!_OS/Ubuntu: sudo apt install libnotify-bin

En Fedora/Nobara: sudo dnf install libnotify

📦 Instalación
Clonar el repositorio:

Bash
git clone https://github.com/joseluisviverom-COLLAB/Attack-Shark-X11-Linux.git
cd Attack-Shark-X11-Linux
Permisos de ejecución:
Dale permisos al script de Bash:

Bash
chmod +x battery_status.sh
Configuración de Permisos USB (Opcional pero recomendado):
Para ejecutar el script sin sudo, añade tu usuario al grupo input o crea una regla udev para el dispositivo.

🖥️ Uso
Simplemente ejecuta el script de Bash:

Bash
./battery_status.sh
Tip de Ingeniero: Puedes mapear este script a un atajo de teclado (Keyboard Shortcut) en la configuración de tu sistema (ej. Super + B) para ver la batería mientras juegas Arma 3.

🏗️ Estructura del Proyecto
example.ts: Lógica principal en TypeScript que interactúa con el buffer del ratón.

battery_status.sh: Wrapper en Bash que gestiona la salida y las notificaciones.
