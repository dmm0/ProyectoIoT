# ProyectoIoT

El proyecto consiste en un prototipo a escala de un cuarto de servidores (Data Center crítico) basado en la plataforma Particle.io (Particle Argon). El sistema supervisa en tiempo real las condiciones térmicas y de humedad del área de racks, automatiza la apertura de una escotilla de extracción de aire caliente mediante un servomotor y gestiona la seguridad física ante el ingreso de personal mediante detección de movimiento, alertas auditivas/visuales y validación de acceso físico y remoto a través de una interfaz web.

​2. Listado Completo de Componentes
​Microcontrolador: 1x Particle Argon (con antena Wi-Fi conectada a Particle Cloud).
​Sensores:
​1x Sensor de temperatura y humedad digital (DHT11 o DHT22) — o LM35 si solo se mide temperatura, aunque DHT11/DHT22 cubre ambas variables en un solo pin.
​1x Sensor de movimiento infrarrojo pasivo (PIR HC-SR501).
​Actuadores e Indicadores:
​1x Micro servomotor (SG90 o MG90S) para la escotilla de extracción de aire.
​1x Buzzer activo o pasivo (bocina piezoeléctrica de 5V) para la alarma sonora.
​3x LEDs de 5mm (1 Verde, 1 Amarillo/Ámbar, 1 Rojo) como semáforo de estado del centro.
​1x Push button (botón pulsador de 2 o 4 pines) para el registro/validación de acceso autorizado.
​Prototipado y Alimentación:
​1x Protoboard (830 o 400 puntos).
​3x Resistencias de 220\ \Omega o 330\ \Omega (protección para los LEDs).
​1x Resistencia de 10\ \text{k}\Omega (para configuración pull-down/pull-up del botón, o usar INPUT_PULLDOWN interno del Argon).
​Cables jumper (Macho-Macho y Macho-Hembra).
​Cable Micro-USB y fuente de alimentación de 5V (laptop o eliminador USB).
