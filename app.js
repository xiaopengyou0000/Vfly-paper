(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Hero video */
  const heroVideo = document.getElementById("heroVideo");
  const heroToggle = document.getElementById("heroToggle");

  const setHeroLabel = (playing) => {
    if (!heroToggle) return;
    heroToggle.textContent = playing ? "Pause" : "Play";
    heroToggle.setAttribute("aria-pressed", String(playing));
    heroToggle.setAttribute("aria-label", playing ? "Pause the video" : "Play the video");
  };

  if (heroVideo && heroToggle) {
    heroVideo.addEventListener("play", () => setHeroLabel(true));
    heroVideo.addEventListener("pause", () => setHeroLabel(false));
    heroToggle.addEventListener("click", () => {
      if (heroVideo.paused) heroVideo.play().catch(() => {});
      else heroVideo.pause();
    });
    setHeroLabel(!heroVideo.paused);
    if (!reduceMotion) heroVideo.play().catch(() => {});
  }

  /* Four-flight gallery: play when the section is in view, pause when it leaves. */
  const clips = [...document.querySelectorAll(".clip")];
  const clipToggle = document.getElementById("clipToggle");
  const flightsSection = document.getElementById("flights");

  const updateClipLabel = () => {
    if (!clipToggle) return;
    const playing = clips.some((video) => !video.paused);
    clipToggle.textContent = playing ? "Pause clips" : "Play clips";
    clipToggle.setAttribute("aria-pressed", String(playing));
    clipToggle.setAttribute("aria-label", playing ? "Pause all clips" : "Play all clips");
  };

  const playClips = () => {
    clips.forEach((video) => video.play().catch(() => {}));
  };

  const pauseClips = () => {
    clips.forEach((video) => video.pause());
  };

  clips.forEach((video) => {
    video.addEventListener("play", updateClipLabel);
    video.addEventListener("pause", updateClipLabel);
  });

  if (clipToggle) {
    clipToggle.addEventListener("click", () => {
      if (clips.some((video) => !video.paused)) pauseClips();
      else playClips();
    });
  }

  if (clips.length && flightsSection && "IntersectionObserver" in window && !reduceMotion) {
    const clipObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) playClips();
          else pauseClips();
        });
      },
      { threshold: 0.32 }
    );
    clipObserver.observe(flightsSection);
  }

  updateClipLabel();

  /* Forecast: time slider and reference/guess divider */
  const frameTimes = [0.5, 1.1, 1.7, 2.3, 2.9, 3.5, 4.0];
  const cameraImage = document.getElementById("cameraImage");
  const referenceImage = document.getElementById("referenceImage");
  const predictionImage = document.getElementById("predictionImage");
  const timeSlider = document.getElementById("timeSlider");
  const timeLabel = document.getElementById("timeLabel");
  const timeValue = document.getElementById("timeValue");

  frameTimes.forEach((_, index) => {
    [0, 1, 2].forEach((panel) => {
      const image = new Image();
      image.src = `${index}-${panel}.webp`;
    });
  });

  const setFrame = (index) => {
    const safeIndex = Math.max(0, Math.min(frameTimes.length - 1, Number(index)));
    const time = frameTimes[safeIndex];
    const timeText = `${time.toFixed(1)} s`;

    if (cameraImage) {
      cameraImage.src = `${safeIndex}-0.webp`;
      cameraImage.alt = `Recorded camera frame at ${timeText}`;
    }
    if (referenceImage) {
      referenceImage.src = `${safeIndex}-1.webp`;
      referenceImage.alt = `The real future frame at ${timeText}, shown as a feature grid`;
    }
    if (predictionImage) predictionImage.src = `${safeIndex}-2.webp`;

    if (timeLabel) timeLabel.textContent = timeText;
    if (timeValue) timeValue.textContent = timeText;

    if (timeSlider) {
      timeSlider.value = String(safeIndex);
      timeSlider.setAttribute("aria-valuenow", time.toFixed(1));
      timeSlider.setAttribute("aria-valuetext", timeText);
    }
  };

  const sequenceToggle = document.getElementById("playSequence");
  let sequenceTimer = null;

  const stopSequence = () => {
    if (!sequenceTimer) return;
    window.clearInterval(sequenceTimer);
    sequenceTimer = null;
    if (sequenceToggle) {
      sequenceToggle.textContent = "Play the four seconds";
      sequenceToggle.setAttribute("aria-pressed", "false");
    }
  };

  const startSequence = () => {
    let index = Number(timeSlider?.value || 0);
    if (sequenceToggle) {
      sequenceToggle.textContent = "Pause the four seconds";
      sequenceToggle.setAttribute("aria-pressed", "true");
    }
    sequenceTimer = window.setInterval(() => {
      index = (index + 1) % frameTimes.length;
      setFrame(index);
    }, 680);
  };

  if (timeSlider) {
    setFrame(0);
    timeSlider.addEventListener("input", () => {
      stopSequence();
      setFrame(Number(timeSlider.value));
    });
  }

  if (sequenceToggle && timeSlider) {
    sequenceToggle.setAttribute("aria-pressed", "false");
    sequenceToggle.addEventListener("click", () => {
      if (sequenceTimer) stopSequence();
      else startSequence();
    });
  }

  const compare = document.getElementById("compare");
  const compareHandle = document.getElementById("compareHandle");
  let dragging = false;

  const setSplit = (clientX) => {
    if (!compare) return;
    const rect = compare.getBoundingClientRect();
    const split = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    compare.style.setProperty("--split", `${split}%`);
    if (compareHandle) compareHandle.setAttribute("aria-valuenow", String(Math.round(split)));
  };

  if (compare && compareHandle) {
    compareHandle.addEventListener("pointerdown", (event) => {
      dragging = true;
      setSplit(event.clientX);
      event.preventDefault();
    });

    compareHandle.addEventListener("keydown", (event) => {
      const current = Number(compareHandle.getAttribute("aria-valuenow") || 50);
      let next = current;

      if (event.key === "ArrowLeft") next = Math.max(0, current - 2);
      else if (event.key === "ArrowRight") next = Math.min(100, current + 2);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = 100;
      else return;

      compare.style.setProperty("--split", `${next}%`);
      compareHandle.setAttribute("aria-valuenow", String(next));
      event.preventDefault();
    });

    compare.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && !event.target.closest(".compare-handle")) {
        setSplit(event.clientX);
      }
    });

    window.addEventListener("pointermove", (event) => {
      if (dragging) setSplit(event.clientX);
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    window.addEventListener("pointercancel", () => {
      dragging = false;
    });
  }

  /* Copy the BibTeX */
  const copyButton = document.getElementById("copyBib");
  const bibtex = document.getElementById("bibtex");

  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Nothing else to do.
    }
    textarea.remove();
  };

  if (copyButton && bibtex) {
    copyButton.addEventListener("click", () => {
      const text = bibtex.textContent.trim();
      const finish = () => {
        copyButton.textContent = "Copied";
        window.setTimeout(() => {
          copyButton.textContent = "Copy";
        }, 1600);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(finish).catch(() => {
          fallbackCopy(text);
          finish();
        });
      } else {
        fallbackCopy(text);
        finish();
      }
    });
  }
})();
