# hybrid-nanowire-qubit

Simulation of a Dayem loop qubit made of hybrid nanowires: a superconductor with a layer of metal. The current-phase relation (CPR) is solved from the Usadel equations ([arXiv:1803.01169](https://arxiv.org/abs/1803.01169)).

Website: https://shanks0815-git.github.io/hybrid-nanowire-qubit/

| page | what is there |
|---|---|
| [`/`](https://shanks0815-git.github.io/hybrid-nanowire-qubit/) | the simulation |
| [`derivation/`](https://shanks0815-git.github.io/hybrid-nanowire-qubit/derivation/) | the CPR, step by step |
| [`python/`](https://shanks0815-git.github.io/hybrid-nanowire-qubit/python/) | one Python file for every graph and table |
| [`method/`](https://shanks0815-git.github.io/hybrid-nanowire-qubit/method/) | the model and how it is solved |

The Likharev and 2m+1 CPRs have their own website: [Many-Nanowire Qubit](https://shanks0815-git.github.io/nanowire-qubit-explorer/). The older versions of the simulation are saved there too.

## Where is what in the code

The website is plain HTML, CSS and JavaScript. There is nothing to install or build. In the code the hybrid wire is called `coated_wire`.

| file | what it does |
|---|---|
| `js/coated_wire.js` | solves the equations of the hybrid wire |
| `js/cpr_coated_wire.js` | the current and energy of one hybrid wire |
| `js/cpr_likharev.js`, `js/cpr_power_law.js` | the same for the two formulas it is compared with |
| `js/nanowire_model.js` | the physics: phases, U(phi), the well, the critical current |
| `js/energy_levels.js` | the energy levels in the well |
| `js/page_layout.js`, `js/controls.js`, `js/simulation.js` | the parts of the simulation page, its settings, and what runs it |
| `js/coated_wire_page.js` | the material controls and the section "CPR and material" |
| `js/qubit_drawing.js`, `js/graphs.js`, `js/tables_and_notes.js` | the drawing, the graphs, the tables and explanations |
| `js/site.js` | what every page shares: menu, theme, small helpers |
| `js/documents.js`, `js/derivations.js`, `js/python_code.js` | the other pages |
| `css/style.css` | the look. All colors are at the top |
| `code/` | the Python code ([list](code/README.md)) |
| `tex/` | pictures of the derivation and its LaTeX source |
| `lib/`, `fonts/` | Plotly (graphs), MathJax (formulas) and the fonts, stored here so the site needs no other server |

To look at the website on your computer: `python -m http.server` in this folder, then open http://localhost:8000

To check the solver without a browser: `node tests/coated_wire_check.js`

## License

© 2026 Shashank Satish

- **Code** (`js/`, `css/`, the HTML, the Python files in `code/`, `tests/`): [MIT](LICENSE)
- **Text, derivations and figures** (the words on the pages, `tex/`, `code/figures/`): [CC BY 4.0](LICENSE-CC-BY-4.0). You may share and change them, also in a paper or a talk, if you give credit, link to the license and say what you changed.

Not covered, because other people made them:

- `lib/`: Plotly (MIT) and MathJax (Apache 2.0)
- `fonts/`: Inter and IBM Plex Mono (SIL Open Font License)
- `code/paper_fig2_points.json`: points read from Fig. 2 of [arXiv:1803.01169](https://arxiv.org/abs/1803.01169)
