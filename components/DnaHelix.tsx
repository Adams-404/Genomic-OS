import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const DnaHelix: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Perspective camera for depth
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // --- DNA Geometry Generation ---
    const strandCount = 50; // Number of base pairs
    const radius = 2.5;
    const heightRange = 10;
    const turns = 2.5;

    // Materials
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nodeRedMaterial = new THREE.MeshBasicMaterial({ color: 0xef4444 }); // Tailwind red-500
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.4 });
    const spineMaterial = new THREE.LineBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.3 });

    // Arrays for spine curves
    const spine1Points: THREE.Vector3[] = [];
    const spine2Points: THREE.Vector3[] = [];

    for (let i = 0; i <= strandCount; i++) {
        const t = i / strandCount;
        const angle = t * Math.PI * 2 * turns;
        const y = (t - 0.5) * heightRange;

        // Helix math
        const x1 = Math.cos(angle) * radius;
        const z1 = Math.sin(angle) * radius;
        
        const x2 = Math.cos(angle + Math.PI) * radius; // 180 degree offset
        const z2 = Math.sin(angle + Math.PI) * radius;

        const v1 = new THREE.Vector3(x1, y, z1);
        const v2 = new THREE.Vector3(x2, y, z2);

        spine1Points.push(v1);
        spine2Points.push(v2);

        // 1. Base Pair Line (Rung)
        const rungGeo = new THREE.BufferGeometry().setFromPoints([v1, v2]);
        const rung = new THREE.Line(rungGeo, lineMaterial);
        group.add(rung);
        
        // 2. Nodes (Nucleotides)
        // Only add nodes periodically to keep it minimal
        const sphereGeo = new THREE.SphereGeometry(0.08, 8, 8);
        
        const n1 = new THREE.Mesh(sphereGeo, i % 7 === 0 ? nodeRedMaterial : nodeMaterial);
        n1.position.copy(v1);
        group.add(n1);

        const n2 = new THREE.Mesh(sphereGeo, i % 5 === 0 ? nodeRedMaterial : nodeMaterial);
        n2.position.copy(v2);
        group.add(n2);
    }

    // 3. Spines (The backbones)
    // Using simple lines instead of tubes for wireframe look
    const spine1Geo = new THREE.BufferGeometry().setFromPoints(spine1Points);
    const spine1 = new THREE.Line(spine1Geo, spineMaterial);
    group.add(spine1);

    const spine2Geo = new THREE.BufferGeometry().setFromPoints(spine2Points);
    const spine2 = new THREE.Line(spine2Geo, spineMaterial);
    group.add(spine2);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;

      // Constant rotation
      group.rotation.y += 0.002;

      // Floating
      group.position.y = Math.sin(time) * 0.2;

      // Subtle mouse tilt
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, mouseY * 0.1, 0.05);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, mouseX * 0.1, 0.05);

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
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default DnaHelix;