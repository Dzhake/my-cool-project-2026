// ---------------------------------------------------------------------------
// main.js — startup. Must be the last script: it calls the initial UI
// update and schedules the first render.
// ---------------------------------------------------------------------------

"use strict";

function syncCalcMode() {
    state.calcMode = calcModeSelect.value;
    document.body.classList.remove("mode-length", "mode-area");
    document.body.classList.add("mode-" + state.calcMode);
}

syncCalcMode();
window.addEventListener("pageshow", syncCalcMode);

updateButtons();
updateResult();
setStatus("Select an image to start.");
requestRender(); 