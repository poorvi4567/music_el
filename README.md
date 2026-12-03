# Melakarta Katapayadi

An interactive web app for exploring the **Katapayadi sankhya** system and the **72 Carnatic Melakarta ragas**. Decode a raga name or number into its swaras, listen to the scale, or work backwards from a set of notes to find the raga.

## Features

- **How it works**: Step-by-step walkthrough of Katapayadi consonant-to-digit decoding and encoding with interactive examples highlighted on the digit chart.
- **Name to scale**: Enter a melakarta raga name or number (1–72) to view its swaras, Katapayadi consonant breakdown, derivation steps, and highlighted position on the 72-raga wheel.
- **Scale to name**: Select **Ri and Ga**, **Madhyama**, and **Dha and Ni** combinations to identify the corresponding melakarta raga.
- **Chart and wheel**: Reference view of the Katapayadi consonant chart and the 72-raga Melakarta wheel.
- **Audio playback**: Play the ascending/descending scale or tap individual swaras using Web Audio, with configurable **Sa** pitch, **Tuning** (Just intonation or Equal temperament), and **Speed**.

## Project Structure

- `index.html` — Page layout, tabs, and interactive sections
- `app.js` — Katapayadi decoding/encoding logic, 72-melakarta data, wheel highlighting, and Web Audio playback
- `style.css` — Styling and responsive layout
- `katapayadi_digit_chart.webp` — Katapayadi digit-to-consonant chart
- `melakarta_wheel.png` — 72-raga Melakarta wheel diagram
- `assets/` — Copies of the chart and wheel image assets

## Running Locally

No build step is required. Open `index.html` in a browser, or serve the folder with a local static server:

```bash
python3 -m http.server 8000
```
