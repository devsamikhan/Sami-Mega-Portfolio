/**
 * WebGL Support Detection
 * Returns WebGL version supported (0, 1, or 2)
 */
export function detectWebGL(): number {
  if (typeof window === 'undefined') return 0;

  try {
    const canvas = document.createElement('canvas');

    // Try WebGL 2
    const gl2 = canvas.getContext('webgl2');
    if (gl2) return 2;

    // Try WebGL 1
    const gl1 = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl1) return 1;

    return 0;
  } catch {
    return 0;
  }
}

export function isWebGLSupported(): boolean {
  return detectWebGL() > 0;
}

/**
 * Check if the device is likely low-end (mobile)
 */
export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false;

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');

  if (!gl) return true;

  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
  if (debugInfo) {
    const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
    const lowEndKeywords = ['mali', 'adreno 3', 'adreno 4', 'adreno 5', 'powervr', 'intel'];
    return lowEndKeywords.some((kw) => renderer.toLowerCase().includes(kw));
  }

  // Fallback: assume mobile is low-end
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/**
 * Get max texture size for the device
 */
export function getMaxTextureSize(): number {
  if (typeof window === 'undefined') return 2048;

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
  if (!gl) return 2048;

  return gl.getParameter(gl.MAX_TEXTURE_SIZE);
}
