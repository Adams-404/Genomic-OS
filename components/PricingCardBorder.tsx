import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PricingCardBorder: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    
    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera( -1, 1, 1, -1, 0, 1 );

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    // Set initial size
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- Advanced Shader Material (SDF + Noise) ---
    const uniforms = {
      uTime: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uColor: { value: new THREE.Color(0xff4500) }, // Orange-Red fire/thunder base
      uCornerRadius: { value: 24.0 } // Matches standard rounded-xl/2xl
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec3 uColor;
      uniform float uCornerRadius;
      varying vec2 vUv;

      // Rounded Box SDF
      float sdRoundedBox(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
      }

      // Noise Function
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.0;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // Pixel coordinates centered
        vec2 p = (vUv - 0.5) * uResolution;
        // Box dimensions (half size) - shrinking slightly to fit stroke inside
        vec2 b = uResolution * 0.5 - vec2(6.0); 
        
        // Calculate SDF
        float d = sdRoundedBox(p, b, uCornerRadius);
        
        // Create the "Thunder" / "Energy" pattern
        // We deform the distance field with noise
        float flow = fbm(vUv * 10.0 + vec2(0.0, -uTime * 3.0));
        float spark = fbm(vUv * 20.0 + uTime * 5.0);
        
        // Thickness of the border
        float borderThickness = 3.0;
        
        // Distance to the border line (d=0 is the edge)
        float distToEdge = abs(d);
        
        // Modulate thickness with noise for turbulence
        float noisyDist = distToEdge - (flow * 4.0);
        
        // Intensity Core
        float alpha = 1.0 - smoothstep(0.0, borderThickness, noisyDist);
        
        // Add glow / halo
        float glow = exp(-0.05 * distToEdge);
        
        // Add brighter sparks
        float sparks = smoothstep(0.6, 0.9, spark) * alpha;
        
        // Combine
        vec3 finalColor = uColor;
        // Make core white/yellow hot
        finalColor += vec3(1.0, 0.8, 0.5) * alpha * 2.0; 
        
        // Final alpha mix
        float finalAlpha = alpha + glow * 0.5;
        
        // Mask inside fully
        if (d < -borderThickness - 2.0) finalAlpha = 0.0;
        
        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', handleResize);

    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      uniforms.uTime.value += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(reqId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} className="absolute -inset-[6px] rounded-2xl pointer-events-none z-0 overflow-hidden mix-blend-screen" />
  );
};

export default PricingCardBorder;