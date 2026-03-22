import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GlobeVisualization: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    // Lighter fog to allow seeing the silhouette
    scene.fog = new THREE.FogExp2(0x050505, 0.01);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 16;
    camera.position.y = 4;
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountRef.current.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0x404040, 2.0); 
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(10, 10, 10);
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0x445566, 2.0);
    backLight.position.set(-10, 5, -10);
    scene.add(backLight);

    // --- Globe Geometry ---
    const radius = 5.5;

    // 0. Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const earthNightTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_night_2048.jpg');
    const earthDayTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    
    // 1. Earth Sphere (Physical Material)
    const earthGeo = new THREE.SphereGeometry(radius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({ 
      map: earthDayTexture, // Added Day Map
      color: 0x444444, // Tinted dark to maintain aesthetic
      emissive: 0xffffff,
      emissiveMap: earthNightTexture,
      emissiveIntensity: 0.5, // Balanced intensity
      roughness: 0.6,
      metalness: 0.1,
    });
    const earthSphere = new THREE.Mesh(earthGeo, earthMat);
    earthSphere.rotation.y = -Math.PI / 2; 
    mainGroup.add(earthSphere);

    // 2. Atmosphere Glow (Fresnel Shader)
    const vertexShader = `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;
    const fragmentShader = `
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 4.0);
        gl_FragColor = vec4(0.2, 0.4, 0.8, 1.0) * intensity * 1.5;
      }
    `;
    const atmosGeo = new THREE.SphereGeometry(radius + 0.1, 64, 64);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });
    const atmos = new THREE.Mesh(atmosGeo, atmosMat);
    mainGroup.add(atmos);

    // 3. Markers (Locations)
    const locations = [
      { lat: 42.3601, lon: -71.0589, name: "Boston" },    // Boston
      { lat: 47.3769, lon: 8.5417, name: "Zurich" },     // Zurich
      { lat: 1.3521, lon: 103.8198, name: "Singapore" },  // Singapore
      { lat: 64.1466, lon: -21.9426, name: "Reykjavik" }  // Reykjavik
    ];

    const markerGroup = new THREE.Group();
    mainGroup.add(markerGroup);

    locations.forEach(loc => {
      const phi = (90 - loc.lat) * (Math.PI / 180);
      const theta = (loc.lon + 180) * (Math.PI / 180);

      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = (radius * Math.sin(phi) * Math.sin(theta));
      const y = (radius * Math.cos(phi));

      // Marker Dot
      const dotGeo = new THREE.SphereGeometry(0.1, 16, 16);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(x, y, z);
      
      // Marker Line (Spike)
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0,0,0), 
          new THREE.Vector3(x*1.12, y*1.12, z*1.12)
      ]);
      const lineMat = new THREE.LineBasicMaterial({ color: 0xff3333, transparent: true, opacity: 0.6 });
      const line = new THREE.Line(lineGeo, lineMat);
      
      markerGroup.add(dot);
      markerGroup.add(line);

      // Pulse Ring
      const ringGeo = new THREE.RingGeometry(0.15, 0.18, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff3333, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(x * 1.01, y * 1.01, z * 1.01);
      ring.lookAt(0, 0, 0); 
      markerGroup.add(ring);
    });

    // --- Interaction ---
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    const autoRotateSpeed = 0.0005;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };

      const rotationSpeed = 0.005;
      mainGroup.rotation.y += deltaMove.x * rotationSpeed;
      mainGroup.rotation.x += deltaMove.y * rotationSpeed;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const canvas = renderer.domElement;
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);


    // --- Animate ---
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      
      if (!isDragging) {
        mainGroup.rotation.y += autoRotateSpeed;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(reqId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
  );
};

export default GlobeVisualization;