# Vfly · Learning Visual Dynamics for Drone Flight

[Open the project page](https://xiaopengyou0000.github.io/Vfly-paper/) · [Read the paper](https://arxiv.org/abs/2612.16377)

Zhao Tao and Bailing Tian, Tianjin University.

![Vfly project page](og.jpg)

Vfly takes 16 frames of camera footage and the pilot's stick moves, then guesses the
next four seconds of what the camera will see. The project page is a plain-language
walkthrough of the paper: what the model gets, what it predicts, how the guess is
tested, and what it still cannot do.

The page includes:

- A 30 fps simulator clip from the paper’s best validation example.
- A draggable comparison between the real future frame and Vfly's guess.
- Four more low-error validation flights.
- The command-swap test and the error-over-time chart.
- The limitations, BibTeX, and author contact details.

## Built with

- Plain HTML, CSS, and JavaScript. No build step.
- [Inter](https://fonts.google.com/specimen/Inter), self-hosted in `fonts/`.
- Layout inspired by [Nerfies](https://nerfies.github.io/) and the
  [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template).
- Paper figures and simulator clips: the authors. Paper: arXiv:2612.16377,
  CC BY-NC-ND 4.0.

The chart in the results section uses the paper's validation data and was redrawn
with plain labels. The pipeline figure and the interactive frames come from the paper.
The hero and gallery clips are carved from the paper's native 30 fps validation videos,
using the recorded-command branch; earlier 10 fps page clips were replaced.

## Files

- `index.html` — the page.
- `styles.css` — layout and typography.
- `app.js` — video controls, the time slider, the comparison divider, and BibTeX copy.
- `assets/` — the pipeline figure, the redrawn chart, and the paper grain.
- `fonts/` — self-hosted fonts and their licenses.
- `og.jpg` — the social preview card.

This repository contains the project page, not the training code. The paper has the
full method, experiments, and evaluation details.
