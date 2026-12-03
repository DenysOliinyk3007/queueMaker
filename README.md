# Queue Maker

Interactive builder for mass-spectrometry acquisition queues, for **Thermo**, **Sciex** and **Bruker** instruments, paired to **Evosep** or **Vanquish Neo** LC systems. 

## Features

- Two LC systems: **Evosep** (6 racks, `S1–S6`, positions like `S3:A1`) and
  **Vanquish Neo** (4 colored trays `R/G/B/Y`, positions like `G:A1`). The queue combines
  all racks of the selected autosampler.
- Per-well selection with 3 possible sample types (sample / blank / QC): click a well, **drag to paint a rectangular
  block**, or fill a row / column / whole plate.
- **Batch workflow:** paint a set of wells, pick its method, click **Add to queue**;
  repeat with a different method. One queue can mix multiple MS methods — each run
  carries the method of the batch it was added in. Remove the last batch or clear the
  whole queue at any time.
- **Import a plate-layout CSV** (well grid of names, rows A–H × columns 1–12) into any
  rack: named wells are painted automatically, each name gets your standard prefix, and
  blank/QC wells are detected by keyword.
- Queue follows the **order you click wells** (across all racks and all types).
- Supported sample randomization options: **off** (keep click order), **within each slot**, **across all slots** or **within condition**
- Live CSV preview and export.
- **384-well plate translation window.**

## File naming

Every run name is built in this order, joined with `_`:

```
<date>_<MS>_<LC>_<gradient>_<user>_<sample type>_<free part>
```

| Token | Values |
|---|---|
| date | `YYYYMMDD`, always today |
| MS | `OA1`–`OA5`, `TIMS01`, `TIMS02`, `TIMS05`, `STEL1`, `Zeno1`–`Zeno3` |
| LC | `Eno01`, `Eno02`, … (Evosep, two digits) or `Neo1`, `Neo2`, … (Vanquish Neo) |
| gradient | `Wsp20`–`Wsp120` (Whisper) or `30SPD`–`500SPD` |
| user | personal ID, e.g. `JoDo` |
| sample type | samples and blanks: `SA_<project number>` (`SA` = sample, followed by the biosafety project number); QCs: `ADIAMA_HeLa_<amount>` on the Astrals, `DIAMA_HeLa_<amount>` on all other instruments |
| free part | experiment ID plus well (`…_A1`), `QC_<well>`, `blank_<n>`, or the imported layout name |

Examples:

```
20261203_OA2_Eno03_60SPD_JoDo_SA_A123_MyExperiment_A1
20261203_OA2_Eno03_60SPD_JoDo_SA_A123_MyExperiment_blank_0
20261203_OA2_Eno03_60SPD_JoDo_ADIAMA_HeLa_5ng_MyExperiment_QC_A1
20261203_TIMS02_Eno05_60SPD_JoDo_DIAMA_HeLa_200ng_MyExperiment_QC_A1
```

## Project structure

```
queueMaker/
├── index.html                 # markup
├── css/                       # styling, loaded in order (cascade preserved)
│   ├── theme.css              #   design tokens + light/dark themes
│   ├── base.css               #   reset, header, layout, form controls, panels
│   ├── plate.css              #   paint/import bars, rack sheet, wells, drag
│   ├── queue.css              #   stats, preview table, export bar, buttons
│   └── modal.css              #   384 modal, quadrant schema, input states
├── js/                        # classic scripts, loaded in dependency order
│   ├── core.js                #   constants, state, cfg, localStorage persistence
│   ├── naming.js              #   sample-name builders
│   ├── queue.js               #   ordering, blanks, row/CSV/XML construction
│   ├── render.js              #   plate + preview rendering, updatePreviewOnly
│   ├── interactions.js        #   queue actions, instrument/LC/paint, drag-to-paint
│   ├── modal384.js            #   384-well → 96 quadrant translation modal
│   ├── io.js                  #   CSV layout import, randomization, file save
│   └── main.js                #   bootstrap (restore settings, first render)
├── .nojekyll                  # serve files as-is on GitHub Pages
├── .gitignore
└── README.md
```

## Running with Docker

Static site served by nginx. From the repo root:

```
docker compose up --build -d
```

Then open http://localhost:8123. Stop with `docker compose down`.

