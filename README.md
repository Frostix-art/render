# Mueble de 500 — Remotion

Video vertical (1080x1920, render en GitHub a 1440x2560) sobre el caso viral
de @paprika_lilith: el exhibidor de cartón de Ferrero Rocher vendido de
broma en 500 pesos, el despido en Farmacias Guadalajara, los
pronunciamientos oficiales en X y las marcas que se subieron a la ola
(Huevo San Juan, Sico, Dragonzitos).

- Voz: Esqueleto (Fish Audio, modelo gratuito s2.1-pro-free)
- Videos originales muteados, con la voz encima y el texto en pantalla.
- Guion: `../GUION.md` (en el workspace local; no se sube aquí).

## Render en GitHub Actions

Cada push a `main` que toque `src/`, `package.json` o el workflow dispara
el render. El video queda en la rama `rendered` como `mueble-500-2k.mp4`:

https://github.com/Frostix-art/render/tree/rendered

Los assets (videos y audios de voz) se descargan en el workflow desde
enlaces temporales; no se guardan en el repo porque son binarios.

## Local

```bash
npm install
npx remotion render src/index.ts Mueble500 out/mueble-500.mp4
```
