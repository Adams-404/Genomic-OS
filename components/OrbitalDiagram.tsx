import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const OrbitalDiagram: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- Setup ---
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    
    // Camera - Orthographic for that flat, technical look
    const frustumSize = 10;
    const aspect = width / height;
    const camera = new THREE.OrthographicCamera(
      (frustumSize * aspect) / -2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      frustumSize / -2,
      0.1,
      1000
    );
    camera.position.z = 10;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- Objects ---

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Materials
    const thinLineMaterial = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.6 });
    const dashedLineMaterial = new THREE.LineDashedMaterial({ color: 0x444444, dashSize: 0.2, gapSize: 0.2, transparent: true, opacity: 0.5 });
    const brightNodeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const redNodeMaterial = new THREE.MeshBasicMaterial({ color: 0xef4444 }); // Tailwind red-500
    const dimNodeMaterial = new THREE.MeshBasicMaterial({ color: 0x666666 });
    
    // Helper to create circle
    const createCircle = (radius: number, material: THREE.LineBasicMaterial | THREE.LineDashedMaterial, segments = 64) => {
      const geometry = new THREE.BufferGeometry();
      const points = [];
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, Math.sin(theta) * radius, 0));
      }
      geometry.setFromPoints(points);
      const line = new THREE.Line(geometry, material);
      if (material instanceof THREE.LineDashedMaterial) {
        line.computeLineDistances();
      }
      return line;
    };

    // Helper to create node
    const createNode = (radius: number, angle: number, material: THREE.Material, size: number = 0.08) => {
      const geometry = new THREE.SphereGeometry(size, 16, 16);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      return mesh;
    };

    // -- Rings --
    
    // 1. Outermost Ring (Thin)
    const ring1 = createCircle(4, thinLineMaterial);
    mainGroup.add(ring1);

    // 2. Middle Dashed Ring
    const ring2 = createCircle(3.2, dashedLineMaterial);
    ring2.rotation.z = Math.PI / 4;
    mainGroup.add(ring2);

    // 3. Inner Solid Ring
    const ring3 = createCircle(2.2, thinLineMaterial);
    mainGroup.add(ring3);

    // 4. Innermost Core Ring (Faint)
    const ring4 = createCircle(1.0, new THREE.LineBasicMaterial({ color: 0x333333, transparent: true, opacity: 0.3 }));
    mainGroup.add(ring4);

    // -- Radial Lines --
    const radialGroup = new THREE.Group();
    mainGroup.add(radialGroup);
    
    const dashedRadialMat = new THREE.LineDashedMaterial({ color: 0x333333, dashSize: 0.1, gapSize: 0.1, transparent: true, opacity: 0.4 });
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const pts = [
            new THREE.Vector3(Math.cos(angle) * 1.0, Math.sin(angle) * 1.0, 0),
            new THREE.Vector3(Math.cos(angle) * 4.0, Math.sin(angle) * 4.0, 0)
        ];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const line = new THREE.Line(geo, dashedRadialMat);
        line.computeLineDistances();
        radialGroup.add(line);
    }

    // -- Nodes --

    // Group for Red Node to orbit
    const redNodeGroup = new THREE.Group();
    mainGroup.add(redNodeGroup);
    // Red node on the middle-ish ring (approx radius 2.2 or 3.2)
    const redNode = createNode(2.2, 0, redNodeMaterial, 0.12);
    // Offset angle to match image (bottom left quadrant)
    redNodeGroup.rotation.z = Math.PI * 1.25; 
    redNodeGroup.add(redNode);

    // Static White Nodes
    // Top
    mainGroup.add(createNode(4, Math.PI * 0.5, brightNodeMaterial));
    // Bottom
    mainGroup.add(createNode(4, Math.PI * 1.5, brightNodeMaterial));
    // Sides
    mainGroup.add(createNode(3.2, Math.PI * 0.1, dimNodeMaterial, 0.05));
    mainGroup.add(createNode(3.2, Math.PI * 0.9, dimNodeMaterial, 0.05));
    mainGroup.add(createNode(3.2, Math.PI * 1.1, dimNodeMaterial, 0.05));
    mainGroup.add(createNode(3.2, Math.PI * 1.9, dimNodeMaterial, 0.05));

    // -- Central Sphere --
    // A faint gradient look using a sphere with custom shader or just a very transparent mesh
    const coreGeo = new THREE.SphereGeometry(0.8, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.05,
        depthWrite: false
    });
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreSphere);


    // --- Animation ---
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Slow rotations
      mainGroup.rotation.z += 0.0005; // Very slow global drift
      ring2.rotation.z -= 0.001; // Counter rotation for dashed ring
      redNodeGroup.rotation.z += 0.002; // Red node orbits faster
      
      renderer.render(scene, camera);
    };

    animate();

    // --- Resize Handler ---
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      
      const newAspect = w / h;
      
      camera.left = (frustumSize * newAspect) / -2;
      camera.right = (frustumSize * newAspect) / 2;
      camera.top = frustumSize / 2;
      camera.bottom = frustumSize / -2;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      // Dispose materials/geometries if needed strictly, but browser handles small scenes fine
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default OrbitalDiagram;