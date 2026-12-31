import * as THREE from 'three';

/**
 * Procedural 2D canvas textures so the 3D scene has zero external file dependencies
 * and sharp brushed-metal PBR response at grazing camera angles.
 */

export interface ProceduralTextureSet {
  brushedAlbedo: THREE.CanvasTexture;
  brushedRoughness: THREE.CanvasTexture;
  floorGrid: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Brushed dark steel albedo map (sRGB)
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = 512;
  albedoCanvas.height = 512;
  const aCtx = albedoCanvas.getContext('2d');
  if (aCtx) {
    aCtx.fillStyle = '#181920';
    aCtx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const shade = 20 + Math.floor(Math.sin(y * 0.37) * 4 + (Math.random() - 0.5) * 14);
      const clamped = Math.max(12, Math.min(44, shade));
      aCtx.fillStyle = `rgb(${clamped}, ${clamped + 1}, ${clamped + 4})`;
      aCtx.fillRect(0, y, 512, 1);
    }
    // Subtle machined seam lines
    aCtx.strokeStyle = 'rgba(255,255,255,0.035)';
    aCtx.lineWidth = 1;
    aCtx.beginPath();
    aCtx.moveTo(0, 170);
    aCtx.lineTo(512, 170);
    aCtx.moveTo(0, 342);
    aCtx.lineTo(512, 342);
    aCtx.stroke();
  }
  const brushedAlbedo = new THREE.CanvasTexture(albedoCanvas);
  brushedAlbedo.colorSpace = THREE.SRGBColorSpace;
  brushedAlbedo.wrapS = THREE.RepeatWrapping;
  brushedAlbedo.wrapT = THREE.RepeatWrapping;
  brushedAlbedo.repeat.set(1.5, 1.5);
  brushedAlbedo.anisotropy = maxAnisotropy;

  // 2. Linear roughness map for anisotropic brushed metal feel
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d');
  if (rCtx) {
    rCtx.fillStyle = '#555555';
    rCtx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const v = 56 + Math.floor((Math.random() - 0.5) * 65 + Math.cos(y * 0.25) * 18);
      const c = Math.max(28, Math.min(130, v));
      rCtx.fillStyle = `rgb(${c},${c},${c})`;
      rCtx.fillRect(0, y, 512, 1);
    }
  }
  const brushedRoughness = new THREE.CanvasTexture(roughCanvas);
  brushedRoughness.colorSpace = THREE.NoColorSpace;
  brushedRoughness.wrapS = THREE.RepeatWrapping;
  brushedRoughness.wrapT = THREE.RepeatWrapping;
  brushedRoughness.repeat.set(1.5, 1.5);
  brushedRoughness.anisotropy = maxAnisotropy;

  // 3. Architectural floor slate tile grid (sRGB)
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fCtx = floorCanvas.getContext('2d');
  if (fCtx) {
    fCtx.fillStyle = '#09090d';
    fCtx.fillRect(0, 0, 512, 512);

    // Subtle micro-speckle concrete/slate variation
    for (let i = 0; i < 4500; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const alpha = Math.random() * 0.04;
      fCtx.fillStyle = `rgba(210,210,220,${alpha})`;
      fCtx.fillRect(x, y, 2, 2);
    }

    // Crisp dark architectural panel seams
    fCtx.strokeStyle = 'rgba(255,255,255,0.055)';
    fCtx.lineWidth = 2;
    fCtx.strokeRect(1, 1, 510, 510);
    fCtx.strokeStyle = 'rgba(255,255,255,0.028)';
    fCtx.lineWidth = 1;
    fCtx.beginPath();
    fCtx.moveTo(256, 0);
    fCtx.lineTo(256, 512);
    fCtx.moveTo(0, 256);
    fCtx.lineTo(512, 256);
    fCtx.stroke();
  }
  const floorGrid = new THREE.CanvasTexture(floorCanvas);
  floorGrid.colorSpace = THREE.SRGBColorSpace;
  floorGrid.wrapS = THREE.RepeatWrapping;
  floorGrid.wrapT = THREE.RepeatWrapping;
  floorGrid.repeat.set(16, 16);
  floorGrid.anisotropy = maxAnisotropy;

  // 4. Soft radial contact shadow decal beneath monolith
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d');
  if (sCtx) {
    const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
    grad.addColorStop(0, 'rgba(0,0,0,0.85)');
    grad.addColorStop(0.45, 'rgba(0,0,0,0.45)');
    grad.addColorStop(0.75, 'rgba(20,0,4,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);
  }
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    brushedAlbedo,
    brushedRoughness,
    floorGrid,
    contactShadow,
    dispose: () => {
      brushedAlbedo.dispose();
      brushedRoughness.dispose();
      floorGrid.dispose();
      contactShadow.dispose();
    },
  };
}
