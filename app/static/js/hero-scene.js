(() => {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const container = canvas.parentElement;
  const statusEl = document.getElementById('hero-visual-status');
  const captionEl = container.querySelector('.hero-visual-caption');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ACCENT = 0x38e0a8;
  const ACCENT_GOLD = 0xf2b544;
  const STEEL = 0x232b33;
  const STEEL_LIGHT = 0x323d48;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.35, 7.2);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
    renderer.outputEncoding = THREE.sRGBEncoding;
  }

  // ---------- Lighting rig (gives the metal real shading, not flat wireframe) ----------
  scene.add(new THREE.HemisphereLight(0xbfe8d9, 0x0a0d10, 0.55));
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));

  const keyLight = new THREE.PointLight(ACCENT, 2.2, 20, 1.6);
  keyLight.position.set(-3.2, 2.2, 4.5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(ACCENT_GOLD, 1.6, 20, 1.6);
  rimLight.position.set(3.6, -1.4, 3.2);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xffffff, 0.7, 20, 1.6);
  fillLight.position.set(0, 1.5, 6);
  scene.add(fillLight);

  // ---------- The vault: a real assembled 3D model, not a primitive shape ----------
  const vault = new THREE.Group();
  scene.add(vault);

  const metalMaterial = new THREE.MeshStandardMaterial({ color: STEEL, metalness: 0.85, roughness: 0.32 });
  const metalLightMaterial = new THREE.MeshStandardMaterial({ color: STEEL_LIGHT, metalness: 0.75, roughness: 0.4 });
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: ACCENT, emissive: ACCENT, emissiveIntensity: 1.1, metalness: 0.3, roughness: 0.4,
  });
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: ACCENT_GOLD, emissive: ACCENT_GOLD, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.35,
  });

  // Outer frame ring
  const frame = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.16, 20, 56), metalLightMaterial);
  vault.add(frame);

  // Thin glowing seam between frame and door
  const seam = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.02, 8, 56), accentMaterial);
  vault.add(seam);

  // Door disc (a group so it can swing open on its own hinge axis)
  const door = new THREE.Group();
  door.position.set(-0.05, 0, 0.05);
  vault.add(door);

  const doorFace = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.34, 56), metalMaterial);
  doorFace.rotation.x = Math.PI / 2;
  door.add(doorFace);

  const doorInset = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.38, 56), metalLightMaterial);
  doorInset.rotation.x = Math.PI / 2;
  door.add(doorInset);

  // Locking bolts around the door edge - these retract when "unlocked"
  const boltCount = 8;
  const bolts = [];
  for (let i = 0; i < boltCount; i += 1) {
    const angle = (i / boltCount) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 12), metalLightMaterial);
    bolt.rotation.z = Math.PI / 2;
    bolt.rotation.y = angle;
    const radius = 2.0;
    bolt.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.2);
    bolt.userData.extendedZ = 0.55;
    bolt.userData.retractedZ = 0.05;
    bolt.position.z = bolt.userData.extendedZ;
    door.add(bolt);
    bolts.push(bolt);
  }

  // Combination dial + ticks, sits proud of the door face
  const dial = new THREE.Group();
  dial.position.z = 0.22;
  door.add(dial);

  const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 12, 40), accentMaterial);
  dial.add(dialRing);

  const dialFace = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 32), metalLightMaterial);
  dialFace.rotation.x = Math.PI / 2;
  dial.add(dialFace);

  const tickCount = 14;
  for (let i = 0; i < tickCount; i += 1) {
    const angle = (i / tickCount) * Math.PI * 2;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.05), goldMaterial);
    tick.position.set(Math.cos(angle) * 0.55, Math.sin(angle) * 0.55, 0.08);
    tick.rotation.z = angle + Math.PI / 2;
    dial.add(tick);
  }

  // Handle/lever at the centre
  const handle = new THREE.Group();
  handle.position.z = 0.3;
  dial.add(handle);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.1, 0.1), metalLightMaterial);
  handle.add(handleBar);
  const handleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 20), goldMaterial);
  handleHub.rotation.x = Math.PI / 2;
  handle.add(handleHub);

  // Orbiting encrypted "document" fragments - nods to VaultX's document management
  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);
  const docMaterial = new THREE.MeshStandardMaterial({
    color: ACCENT, emissive: ACCENT, emissiveIntensity: 0.5, metalness: 0.2, roughness: 0.5, transparent: true, opacity: 0.85,
  });
  const docGoldMaterial = new THREE.MeshStandardMaterial({
    color: ACCENT_GOLD, emissive: ACCENT_GOLD, emissiveIntensity: 0.4, metalness: 0.2, roughness: 0.5, transparent: true, opacity: 0.85,
  });
  const docCount = 7;
  const docs = [];
  for (let i = 0; i < docCount; i += 1) {
    const angle = (i / docCount) * Math.PI * 2;
    const radius = 3.3 + (i % 2) * 0.35;
    const doc = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.12 + (i % 3) * 0.02, 0),
      i % 2 === 0 ? docMaterial : docGoldMaterial
    );
    doc.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.3) * 1.1, Math.sin(angle) * radius);
    doc.userData.baseAngle = angle;
    doc.userData.radius = radius;
    doc.userData.speed = 0.15 + (i % 3) * 0.05;
    orbitGroup.add(doc);
    docs.push(doc);
  }

  // Fine ambient particle dust for depth
  const particleCount = 90;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 4.2 + Math.random() * 1.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    particlePositions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({ color: 0x8fb8ac, size: 0.03, transparent: true, opacity: 0.4 })
  );
  scene.add(particles);

  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- Pointer parallax ----------
  let targetRotY = 0;
  let targetRotX = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  container.addEventListener('mousemove', (event) => {
    const rect = container.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    targetRotY = px * 0.5;
    targetRotX = py * 0.35;
  });
  container.addEventListener('mouseleave', () => {
    targetRotY = 0;
    targetRotX = 0;
  });

  // ---------- Unlock sequence ----------
  // Bolts retract, dial spins down, handle turns, door eases open on its hinge,
  // then everything settles into a slow idle rotation. One orchestrated moment,
  // not scattered effects.
  const introDuration = prefersReducedMotion ? 0 : 2000;
  const introStart = performance.now();
  let introDone = introDuration === 0;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  if (statusEl) {
    requestAnimationFrame(() => statusEl.classList.add('is-visible'));
  }

  function runIntro(elapsed) {
    const t = Math.min(elapsed / introDuration, 1);
    const eased = easeOutCubic(t);

    bolts.forEach((bolt) => {
      bolt.position.z = bolt.userData.extendedZ + (bolt.userData.retractedZ - bolt.userData.extendedZ) * eased;
    });

    dial.rotation.z = -eased * Math.PI * 2.4;
    handle.rotation.z = eased * (Math.PI / 2.2);
    door.rotation.y = eased * -0.42;
    dialRing.material.emissiveIntensity = 1.1 + Math.sin(t * Math.PI) * 1.4;

    if (t >= 1 && !introDone) {
      introDone = true;
      if (statusEl) {
        statusEl.textContent = 'Access granted';
        statusEl.classList.add('is-granted');
      }
      if (captionEl) {
        captionEl.classList.add('is-visible');
      }
    }
  }

  if (introDuration === 0) {
    bolts.forEach((bolt) => { bolt.position.z = bolt.userData.retractedZ; });
    door.rotation.y = -0.42;
    if (statusEl) {
      statusEl.textContent = 'Access granted';
      statusEl.classList.add('is-visible', 'is-granted');
    }
    if (captionEl) captionEl.classList.add('is-visible');
  }

  let time = 0;

  function animate(now) {
    const elapsed = now - introStart;
    if (!introDone) {
      runIntro(elapsed);
    } else {
      dial.rotation.z -= 0.0015;
    }

    time += prefersReducedMotion ? 0 : 0.004;

    currentRotX += (targetRotX - currentRotX) * 0.06;
    currentRotY += (targetRotY - currentRotY) * 0.06;
    vault.rotation.x = currentRotX + Math.sin(time * 0.5) * 0.03;
    vault.rotation.y = currentRotY + time * 0.12;

    orbitGroup.rotation.y = time * 0.25;
    docs.forEach((doc, i) => {
      const bob = Math.sin(time * 1.4 + i) * 0.15;
      doc.position.y = Math.sin(doc.userData.baseAngle * 1.3) * 1.1 + bob;
      doc.rotation.x += 0.01;
      doc.rotation.y += 0.014;
    });

    keyLight.position.x = -3.2 + Math.sin(time * 0.4) * 0.4;
    rimLight.position.x = 3.6 + Math.cos(time * 0.3) * 0.4;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
