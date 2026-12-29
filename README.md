# Vfly · Learning Visual Dynamics for Drone Flight

[Open the project page](https://xiaopengyou0000.github.io/Vfly-paper/) · [Read the paper](https://arxiv.org/abs/2612.16377) · [Hugging Face Papers](https://huggingface.co/papers/2612.16377) · [Hugging Face Space](https://huggingface.co/spaces/tztztz001/Vfly) · [知乎长文](https://zhuanlan.zhihu.com/p/2121305373269410266) · [知乎视频](https://www.zhihu.com/pin/2121308920568403194) · [B站](https://www.bilibili.com/video/BV1fc2uzxEx5)

Zhao Tao and Bailing Tian, Tianjin University.

![Vfly project page](og.jpg)

Vfly learns control-driven visual dynamics for drone flight. It reads 16 frames of
history and the controls already flown, builds a predictive state, then rolls it
forward under future stick commands to predict future visual features. The project
page is a plain-language walkthrough of the paper: what the model gets, what it
predicts, how the guess is tested, and what it still cannot do.

The page includes a 20-second A/B film, plus:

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
- `promo/` — the 16:9 A/B film, the 9:16 cut, and their posters.
- `og.jpg` — the social preview card.

This repository contains the project page, not the training code. The paper has the
full method, experiments, and evaluation details.
