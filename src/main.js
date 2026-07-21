(function () {
    const AsteroidScene = window.AsteroidScene;

    const state = {
        mode: "yarkovsky",
        rotationDirection: 1,
        driftRate: 0.5,
        isSimulating: !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };

    const elements = {
        sceneRoot: document.getElementById("scene-root"),
        focusCopy: document.getElementById("focus-copy"),
        rotationCopy: document.getElementById("rotation-copy"),
        driftSection: document.getElementById("drift-section"),
        rotationSection: document.getElementById("rotation-section"),
        driftRate: document.getElementById("drift-rate"),
        driftValue: document.getElementById("drift-value"),
        toggleSimulation: document.getElementById("toggle-sim"),
        restartSimulation: document.getElementById("restart-sim"),
        resultTitle: document.getElementById("result-title"),
        resultArrow: document.getElementById("result-arrow"),
        causeChain: document.getElementById("cause-chain"),
        lessonCard: document.getElementById("lesson-card"),
        mechanismPanel: document.getElementById("mechanism-panel"),
        mechanismCopy: document.getElementById("mechanism-copy"),
        asteroidCloseup: document.getElementById("asteroid-closeup"),
        axisCopy: document.getElementById("axis-copy"),
        spinArc: document.getElementById("spin-arc"),
        spinStatus: document.getElementById("spin-status"),
        driftFlow: document.getElementById("drift-flow"),
        semimajorResult: document.getElementById("semimajor-result"),
        orbitalDriftResult: document.getElementById("orbital-drift-result"),
        bodyRecoilArrow: document.getElementById("body-recoil-arrow"),
        modeButtons: Array.from(document.querySelectorAll("[data-mode]")),
        rotationButtons: Array.from(document.querySelectorAll("[data-rotation]")),
        status: document.getElementById("scene-status")
    };

    if (!AsteroidScene || !elements.sceneRoot) {
        document.body.classList.add("scene-failed");
        return;
    }

    let scene;
    try {
        scene = new AsteroidScene(elements.sceneRoot);
    } catch (error) {
        document.body.classList.add("scene-failed");
        console.error("ATDS could not initialize the 3D scene.", error);
        return;
    }

    function renderCopy() {
        const isOutward = state.rotationDirection === 1;
        elements.focusCopy.textContent = state.mode === "yarkovsky"
            ? "Compare the instantaneous red thermal-recoil vector with the teal long-term orbital change from the initial orbit."
            : "Watch how uneven thermal torque changes the irregular asteroid's spin state.";
        elements.rotationCopy.textContent =
            isOutward
                ? "In this simplified view, prograde spin produces outward orbital drift."
                : "In this simplified view, retrograde spin produces inward orbital drift.";
        elements.resultTitle.textContent = state.mode === "yarkovsky"
            ? (isOutward ? "Outward orbital drift" : "Inward orbital drift")
            : "Spin state is changing";
        elements.resultArrow.textContent = state.mode === "yarkovsky"
            ? (isOutward ? "↑" : "↓")
            : "↻";
        elements.causeChain.replaceChildren();
        const causes = state.mode === "yarkovsky"
            ? (isOutward
                ? ["Prograde spin", "Forward thermal-recoil component", "Orbital energy increases", "Semimajor axis increases", "Outward orbital drift"]
                : ["Retrograde spin", "Backward thermal-recoil component", "Orbital energy decreases", "Semimajor axis decreases", "Inward orbital drift"])
            : ["Irregular shape", "Uneven thermal torque", "Spin state changes"];
        elements.causeChain.style.setProperty("--result-step-count", causes.length);
        causes.forEach((cause) => {
            const item = document.createElement("li");
            item.textContent = cause;
            elements.causeChain.appendChild(item);
        });
        elements.spinArc.textContent = isOutward ? "↻" : "↺";
        elements.axisCopy.textContent = isOutward
            ? "Prograde · Rotating in the orbital direction"
            : "Retrograde · Rotating opposite to the orbital direction";
        elements.mechanismCopy.textContent = isOutward
            ? "Due to thermal inertia, the afternoon side remains warmer and emits delayed thermal radiation, producing a forward recoil component and long-term outward orbital drift."
            : "Due to thermal inertia, the afternoon side remains warmer and emits delayed thermal radiation, producing a backward recoil component and long-term inward orbital drift.";
        elements.spinStatus.textContent = state.mode === "yarkovsky"
            ? (isOutward
                ? "↻ Prograde · Rotating in the orbital direction"
                : "↺ Retrograde · Rotating opposite to the orbital direction")
            : "YORP · spin state changing";
        elements.semimajorResult.textContent = isOutward ? "Semimajor axis increases" : "Semimajor axis decreases";
        elements.orbitalDriftResult.textContent = isOutward ? "Outward orbital drift" : "Inward orbital drift";
        elements.bodyRecoilArrow.textContent = isOutward ? "↗" : "↖";
        elements.bodyRecoilArrow.setAttribute(
            "aria-label",
            isOutward
                ? "Thermal recoil points outward from the upper-right afternoon surface"
                : "Thermal recoil points outward from the upper-left afternoon surface"
        );
        elements.asteroidCloseup.className = "asteroid-closeup lesson-step-4" +
            (isOutward ? "" : " retrograde");
        elements.toggleSimulation.textContent = state.isSimulating ? "Pause" : "Resume";
    }

    function renderState() {
        renderCopy();

        elements.modeButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.mode === state.mode);
            button.setAttribute("aria-pressed", String(button.dataset.mode === state.mode));
        });

        elements.rotationButtons.forEach((button) => {
            button.classList.toggle("active", Number(button.dataset.rotation) === state.rotationDirection);
            button.setAttribute("aria-pressed", String(Number(button.dataset.rotation) === state.rotationDirection));
        });

        elements.driftSection.classList.toggle("hidden", state.mode !== "yorp");
        elements.rotationSection.classList.toggle("hidden", state.mode !== "yarkovsky");
        elements.lessonCard.classList.toggle("hidden", state.mode !== "yarkovsky");
        elements.mechanismPanel.classList.toggle("hidden", state.mode !== "yarkovsky");
        elements.driftValue.textContent = state.driftRate.toFixed(1) + "×";
        elements.toggleSimulation.setAttribute("aria-pressed", String(!state.isSimulating));

        scene.update({
            mode: state.mode,
            rotationDirection: state.rotationDirection,
            driftRate: state.driftRate,
            isSimulating: state.isSimulating
        });
    }

    function bindEvents() {
        elements.modeButtons.forEach((button) => {
            button.addEventListener("click", function () {
                state.mode = button.dataset.mode;
                renderState();
            });
        });

        elements.rotationButtons.forEach((button) => {
            button.addEventListener("click", function () {
                state.rotationDirection = Number(button.dataset.rotation);
                renderState();
            });
        });

        elements.driftRate.addEventListener("input", function (event) {
            state.driftRate = Number(event.target.value);
            renderState();
        });

        elements.toggleSimulation.addEventListener("click", function () {
            state.isSimulating = !state.isSimulating;
            renderState();
        });

        elements.restartSimulation.addEventListener("click", function () {
            scene.restart();
            state.isSimulating = true;
            renderState();
        });

        window.addEventListener("beforeunload", function () {
            scene.dispose();
        });
    }

    bindEvents();
    renderState();
})();
