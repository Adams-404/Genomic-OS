import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const AnalysisDiagram: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(5, 5, 8);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // --- Visualization: 3D Data Grid Scanning ---
    
    // 1. Grid of blocks representing Genomic Data
    const gridSize = 6;
    const spacing = 0.8;
    const geometry = new THREE.BoxGeometry(0.5, 0.1, 0.5);
    const material = new THREE.MeshBasicMaterial({ 
        color: 0x444444, 
        transparent: true, 
        opacity: 0.3,
        wireframe: true 
    });
    const activeMaterial = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    const cubes: THREE.Mesh[] = [];

    for (let x = -gridSize/2; x < gridSize/2; x++) {
        for (let z = -gridSize/2; z < gridSize/2; z++) {
            const cube = new THREE.Mesh(geometry, material);
            cube.position.set(x * spacing, 0, z * spacing);
            group.add(cube);
            cubes.push(cube);
        }
    }

    // 2. Scanning Laser Plane
    const laserGeo = new THREE.PlaneGeometry(gridSize * spacing, gridSize * spacing);
    const laserMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending
    });
    const laserPlane = new THREE.Mesh(laserGeo, laserMat);
    laserPlane.rotation.x = -Math.PI / 2;
    group.add(laserPlane);

    // 3. Central Processing Core (Sphere)
    const coreGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const coreMat = new THREE.MeshBasicMaterial({ 
        color: 0xffffff, 
        wireframe: true,
        transparent: true,
        opacity: 0.2
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.y = 2.5;
    group.add(core);

    // Connecting lines from grid to core
    const linesGeo = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    const linesMat = new THREE.LineBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.0 }); // Start hidden
    const lines = new THREE.LineSegments(linesGeo, linesMat);
    group.add(lines);

    
    // --- Animation ---
    let time = 0;
    let reqId: number;

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      time += 0.02;

      // Rotate whole group slowly
      group.rotation.y = time * 0.1;

      // Animate Laser Scanning
      const scanPos = Math.sin(time) * (gridSize * spacing) * 0.4;
      laserPlane.position.x = scanPos;

      // Core pulsing
      core.rotation.x -= 0.01;
      core.rotation.y -= 0.01;
      const scale = 1 + Math.sin(time * 2) * 0.05;
      core.scale.set(scale, scale, scale);

      // Light up cubes based on scan position
      cubes.forEach(cube => {
          // Local position after group rotation is tricky, just use world or simplified local logic
          // Here we just check distance to scan plane's local x
          const dist = Math.abs(cube.position.x - laserPlane.position.x);
          if (dist < 0.5) {
              cube.material = activeMaterial;
              cube.scale.y = 5 + Math.random() * 5; // Data spike
          } else {
              cube.material = material;
              cube.scale.y = 1;
          }
      });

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
      cancelAnimationFrame(reqId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default AnalysisDiagram;