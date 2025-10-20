## Como correr
Para ejecutar el código se deben instalar las dependencias:

```bash
npm install
```

Una vez instaladas las dependencias hay que iniciar el servidor con

```bash
npm run dev
```

## Como funciona

Se asume que los paneles pueden estar en dos orientaciones: su orientación original o una rotada por 90°. Se ignoran otros tipos de rotaciones para simplificar el problema y reducir los cálculos.

Para cada configuración de techo y panel, se exploran dos intentos:

1. Partir llenando en la orientación original y rellenar la franja inferior con paneles rotados.

2. Partir llenando en la orientación rotada y rellenar la franja inferior con paneles en la orientación original.

Finalmente, se elige la opción que maximiza la cantidad total de paneles.

La franja vertical a la derecha no se considera directamente, porque uno de los dos intentos siempre la vuelve irrelevante:

- Si parto con la orientación donde el lado horizontal es el más corto, la franja vertical que sobra es más angosta que el panel y no se puede aprovechar.

- Si parto con la orientación donde el lado horizontal es el más largo, al rellenar con la orientación rotada uso el lado corto como base, lo que maximiza el uso horizontal en la segunda pasada y minimiza el sobrante vertical.

En otras palabras, uno de los dos órdenes minimiza la franja vertical y maximiza la horizontal, por lo que no hace falta un tercer paso.

A partir de estos dos intentos se cubren naturalmente los tres escenarios posibles al llenar el techo:

- Techo completamente cubierto: no sobra espacio, no se hace nada más.

- Sobra en una dirección: se rellena la franja inferior usando la orientación opuesta.

- Sobra en ambas direcciones (forma de “L”): uno de los dos intentos dejará una franja vertical demasiado angosta para aprovechar, y el otro la convertirá en una franja inferior que sí se puede llenar. Al elegir el mejor de los dos, se obtiene un resultado eficiente sin necesidad de manejar la franja vertical directamente.