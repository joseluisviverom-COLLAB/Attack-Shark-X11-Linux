#!/bin/bash
# Ejecuta el driver y guarda el resultado
RESULTADO=$(sudo tsx /home/themalkingamer/attack-shark-x11-driver-main/example.ts | grep -oP 'Nivel de batería: \K\d+%')

# Muestra una notificación en el escritorio
if [ -z "$RESULTADO" ]; then
    notify-send "Mouse X11" "No se pudo leer la batería. ¡Muévelo!" --icon=input-mouse
else
    notify-send "Mouse X11" "Batería actual: $RESULTADO" --icon=battery
fi
