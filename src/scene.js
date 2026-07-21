(function () {
    class AsteroidScene {
    constructor(container) {
        this.container = container;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.asteroid = null;
        this.orbitRing = null;
        this.trail = null;
        this.sunArrow = null;
        this.forceArrow = null;
        this.driftArrow = null;
        this.animationFrame = null;
        this.resizeObserver = null;
        this.lastFrameTime = null;
        this.labels = {};
        this.state = {
            mode: "yarkovsky",
            rotationDirection: 1,
            driftRate: 0.5,
            isSimulating: true
        };
        this.motion = {
            angle: 0,
            currentRadius: 12
        };
        this.handleResize = this.handleResize.bind(this);
        this.handleThemeChange = this.handleThemeChange.bind(this);
        this.init();
    }

    init() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
        window.addEventListener("atds:themechange", this.handleThemeChange);
        this.createSceneLabels();

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(46, 1, 0.1, 1000);
        this.camera.up.set(0, 0, -1);
        this.camera.position.set(0, 35, 0.01);
        this.camera.lookAt(0, 0, 0);

        this.createEnvironment();
        this.resetModeAssets();
        this.handleResize();
        window.addEventListener("resize", this.handleResize);
        if (window.ResizeObserver) {
            this.resizeObserver = new ResizeObserver(this.handleResize);
            this.resizeObserver.observe(this.container);
        }
        this.animate(window.performance.now());
    }

    createEnvironment() {
        const starGeometry = new THREE.BufferGeometry();
        const starCoords = [];
        for (let i = 0; i < 2200; i += 1) {
            starCoords.push(
                (Math.random() - 0.5) * 220,
                (Math.random() - 0.5) * 220,
                (Math.random() - 0.5) * 220
            );
        }
        starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starCoords, 3));
        const stars = new THREE.Points(
            starGeometry,
            new THREE.PointsMaterial({ color: 0x777c82, size: 0.14, transparent: true, opacity: 0.58 })
        );
        this.scene.add(stars);

        this.scene.add(new THREE.AmbientLight(0x6b7075, 1.25));

        const sunLight = new THREE.PointLight(0xfff2cc, 2.4, 120);
        sunLight.position.set(0, 0, 0);
        this.scene.add(sunLight);

        const sun = new THREE.Mesh(
            new THREE.SphereGeometry(2.2, 32, 32),
            new THREE.MeshBasicMaterial({ color: 0xd4a84b })
        );
        this.scene.add(sun);

        const trailGeometry = new THREE.BufferGeometry();
        const trailPositions = new Float32Array(700 * 3);
        trailGeometry.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
        const trailMaterial = new THREE.LineBasicMaterial({
            color: 0xb8860b,
            transparent: true,
            opacity: 0.58
        });
        this.trail = {
            mesh: new THREE.Line(trailGeometry, trailMaterial),
            positions: [],
            maxPoints: 700
        };
        this.scene.add(this.trail.mesh);
    }

    createSceneLabels() {
        ["force", "drift"].forEach((name) => {
            const label = document.createElement("span");
            label.className = "scene-label scene-label-" + name;
            label.textContent = {
                force: "Thermal recoil",
                drift: "Long-term orbital drift"
            }[name];
            this.container.appendChild(label);
            this.labels[name] = label;
        });
    }

    resetModeAssets() {
        if (this.asteroid) {
            this.scene.remove(this.asteroid);
            this.disposeObject(this.asteroid);
        }
        if (this.orbitRing) {
            this.scene.remove(this.orbitRing);
            this.disposeObject(this.orbitRing);
        }
        [this.sunArrow, this.forceArrow, this.driftArrow].forEach((arrow) => {
            if (arrow) {
                this.scene.remove(arrow);
                this.disposeObject(arrow);
            }
        });

        const ringGeometry = new THREE.TorusGeometry(12, 0.02, 16, 120);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0x777c82,
            transparent: true,
            opacity: 0.28,
            side: THREE.DoubleSide
        });
        this.orbitRing = new THREE.Mesh(ringGeometry, ringMaterial);
        this.orbitRing.rotation.x = Math.PI / 2;
        this.scene.add(this.orbitRing);

        let geometry;
        if (this.state.mode === "yarkovsky") {
            geometry = new THREE.IcosahedronGeometry(1.2, 2);
        } else {
            geometry = new THREE.IcosahedronGeometry(1.2, 1);
            const positions = geometry.attributes.position;
            for (let i = 0; i < positions.count; i += 1) {
                const point = new THREE.Vector3().fromBufferAttribute(positions, i);
                point.multiplyScalar(0.68 + Math.random() * 0.62);
                positions.setXYZ(i, point.x, point.y, point.z);
            }
        }
        geometry.computeVertexNormals();

        const material = new THREE.MeshStandardMaterial({
            color: 0x918980,
            roughness: 0.88,
            metalness: 0.16,
            flatShading: true
        });

        this.asteroid = new THREE.Mesh(geometry, material);
        this.asteroid.position.set(12, 0, 0);
        this.scene.add(this.asteroid);

        this.sunArrow = new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 0, 0),
            3,
            0xd4a84b,
            0.55,
            0.34
        );
        this.forceArrow = new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 0, 0),
            4,
            0xef4444,
            0.65,
            0.4
        );
        this.driftArrow = new THREE.ArrowHelper(
            new THREE.Vector3(1, 0, 0),
            new THREE.Vector3(0, 0, 0),
            3.2,
            this.getDriftColor(),
            0.75,
            0.42
        );
        this.scene.add(this.sunArrow);
        this.scene.add(this.forceArrow);
        this.scene.add(this.driftArrow);

        this.motion.currentRadius = 12;
        this.trail.positions = [];
        this.trail.mesh.geometry.setDrawRange(0, 0);
    }

    update(nextState) {
        const previousMode = this.state.mode;
        this.state = { ...this.state, ...nextState };
        if (previousMode !== this.state.mode) {
            this.resetModeAssets();
        }
    }

    restart() {
        this.motion.angle = 0;
        this.motion.currentRadius = 12;
        this.asteroid.position.set(12, 0, 0);
        this.asteroid.rotation.set(0, 0, 0);
        this.trail.positions = [];
        this.trail.mesh.geometry.setDrawRange(0, 0);
        this.lastFrameTime = window.performance.now();
    }

    animate(timestamp) {
        this.animationFrame = window.requestAnimationFrame((nextTimestamp) => this.animate(nextTimestamp));
        const elapsedSeconds = this.lastFrameTime === null
            ? 0
            : Math.min((timestamp - this.lastFrameTime) / 1000, 0.1);
        this.lastFrameTime = timestamp;

        if (this.asteroid && this.state.isSimulating) {
            this.motion.angle += 0.3 * elapsedSeconds;

            if (this.state.mode === "yarkovsky") {
                this.motion.currentRadius += 0.09 * elapsedSeconds * this.state.rotationDirection;
            } else {
                this.motion.currentRadius +=
                    0.24 * elapsedSeconds * Math.sin(timestamp * 0.0008) * this.state.driftRate;
            }

            this.motion.currentRadius = THREE.MathUtils.clamp(this.motion.currentRadius, 5, 16);

            this.asteroid.position.set(
                Math.cos(this.motion.angle) * this.motion.currentRadius,
                0,
                Math.sin(this.motion.angle) * this.motion.currentRadius
            );

            this.updateTrail();

            // The camera looks down on the orbital plane, so the sign is inverted
            // to match the clockwise/counterclockwise symbols shown in the UI.
            this.asteroid.rotation.y -= 1.8 * elapsedSeconds * this.state.rotationDirection;
            if (this.state.mode === "yorp") {
                this.asteroid.rotation.z += 0.6 * elapsedSeconds * this.state.driftRate;
                this.asteroid.rotation.x += 0.3 * elapsedSeconds * this.state.driftRate;
            }

        }

        this.updateVectors();
        this.updateSceneLabels();
        this.renderer.render(this.scene, this.camera);
    }

    updateTrail() {
        this.trail.positions.push(this.asteroid.position.x, this.asteroid.position.y, this.asteroid.position.z);
        if (this.trail.positions.length > this.trail.maxPoints * 3) {
            this.trail.positions.splice(0, 3);
        }

        const positionArray = this.trail.mesh.geometry.attributes.position.array;
        positionArray.fill(0);
        for (let i = 0; i < this.trail.positions.length; i += 1) {
            positionArray[i] = this.trail.positions[i];
        }

        this.trail.mesh.geometry.setDrawRange(0, this.trail.positions.length / 3);
        this.trail.mesh.geometry.attributes.position.needsUpdate = true;
    }

    updateVectors() {
        if (!this.asteroid || !this.sunArrow || !this.forceArrow || !this.driftArrow) {
            return;
        }
        const radialDirection = new THREE.Vector3().copy(this.asteroid.position).normalize();

        this.sunArrow.position.copy(this.asteroid.position).addScaledVector(radialDirection, -4.2);
        this.sunArrow.setDirection(radialDirection);

        const driftDirection = new THREE.Vector3()
            .copy(radialDirection)
            .multiplyScalar(this.state.rotationDirection);
        this.driftArrow.position.copy(radialDirection).multiplyScalar(12);
        this.driftArrow.setDirection(driftDirection);
        this.driftArrow.setLength(3.2, 0.65, 0.4);

        const recoilAngle = this.state.rotationDirection === 1 ? (3 * Math.PI) / 4 : Math.PI / 4;
        const recoilDirection = new THREE.Vector3()
            .copy(driftDirection)
            .applyAxisAngle(new THREE.Vector3(0, 1, 0), recoilAngle)
            .normalize();
        this.forceArrow.position.copy(this.asteroid.position).addScaledVector(radialDirection, -1.4);
        this.forceArrow.setDirection(recoilDirection);

        const isYarkovsky = this.state.mode === "yarkovsky";
        this.sunArrow.visible = isYarkovsky;
        this.forceArrow.visible = isYarkovsky;
        this.driftArrow.visible = isYarkovsky;
    }

    getDriftColor() {
        return document.documentElement.dataset.theme === "light" ? 0x087b70 : 0x2dd4bf;
    }

    handleThemeChange() {
        if (this.driftArrow) {
            this.driftArrow.setColor(this.getDriftColor());
        }
    }

    handleResize() {
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        this.camera.aspect = width / height;
        const narrowStageScale = 1 / Math.min(this.camera.aspect, 1);
        this.camera.position.set(0, 56 * narrowStageScale, 0.01 * narrowStageScale);
        this.camera.lookAt(0, 0, 0);
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    positionLabel(label, worldPosition, offsetX, offsetY) {
        const projected = worldPosition.clone().project(this.camera);
        const desiredX = (projected.x * 0.5 + 0.5) * this.container.clientWidth + offsetX;
        const desiredY = (-projected.y * 0.5 + 0.5) * this.container.clientHeight + offsetY;
        const edgePadding = 8;
        const maxX = Math.max(edgePadding, this.container.clientWidth - label.offsetWidth - edgePadding);
        const maxY = Math.max(edgePadding, this.container.clientHeight - label.offsetHeight - edgePadding);
        const x = THREE.MathUtils.clamp(desiredX, edgePadding, maxX);
        const y = THREE.MathUtils.clamp(desiredY, edgePadding, maxY);
        label.style.transform = `translate(${x}px, ${y}px)`;
        label.classList.toggle("is-behind", projected.z < -1 || projected.z > 1);
    }

    updateSceneLabels() {
        if (!this.asteroid) {
            return;
        }
        this.positionLabel(this.labels.force, this.asteroid.position, 42, 12);
        const driftLabelPosition = new THREE.Vector3()
            .copy(this.asteroid.position)
            .normalize()
            .multiplyScalar(12 + 1.6 * this.state.rotationDirection);
        this.positionLabel(this.labels.drift, driftLabelPosition, -132, 42);
        this.labels.drift.textContent = this.state.rotationDirection === 1
            ? "Long-term orbital drift · outward"
            : "Long-term orbital drift · inward";
        this.labels.force.classList.toggle(
            "hidden",
            this.state.mode !== "yarkovsky"
        );
        this.labels.drift.classList.toggle("hidden", this.state.mode !== "yarkovsky");
    }

    disposeObject(object) {
        object.traverse((child) => {
            if (child.geometry) {
                child.geometry.dispose();
            }
            if (child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((material) => material.dispose());
            }
        });
    }

    dispose() {
        window.removeEventListener("resize", this.handleResize);
        window.removeEventListener("atds:themechange", this.handleThemeChange);
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        if (this.animationFrame) {
            window.cancelAnimationFrame(this.animationFrame);
        }
        if (this.renderer) {
            this.scene.traverse((object) => {
                if (object.geometry) {
                    object.geometry.dispose();
                }
                if (object.material) {
                    const materials = Array.isArray(object.material) ? object.material : [object.material];
                    materials.forEach((material) => material.dispose());
                }
            });
            this.renderer.dispose();
            this.container.removeChild(this.renderer.domElement);
        }
        Object.values(this.labels).forEach((label) => label.remove());
    }
    }

    window.AsteroidScene = AsteroidScene;
})();
