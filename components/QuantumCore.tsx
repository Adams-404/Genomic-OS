import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const QuantumCore: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // --- Neural DNA Construction ---
    // We will build a DNA double helix where the "nucleotides" are neurons
    // and they connect to each other like a neural network
    
    const neuronCount = 120;
    const radius = 5;
    const heightRange = 25;
    const turns = 2;
    
    const neuronGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const neuronMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const activeNeuronMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    const neurons: THREE.Mesh[] = [];
    const positions: THREE.Vector3[] = [];

    // 1. Generate Neurons along Helix Paths
    for(let i=0; i<neuronCount; i++) {
        const t = i / neuronCount;
        const angle = t * Math.PI * 2 * turns;
        const y = (t - 0.5) * heightRange;
        
        // Helix 1
        const x1 = Math.cos(angle) * radius;
        const z1 = Math.sin(angle) * radius;
        // Add random jitter for "organic" feel
        const jitter = 0.8;
        const p1 = new THREE.Vector3(
            x1 + (Math.random()-0.5)*jitter, 
            y + (Math.random()-0.5)*jitter, 
            z1 + (Math.random()-0.5)*jitter
        );
        
        // Helix 2 (Offset by PI)
        const x2 = Math.cos(angle + Math.PI) * radius;
        const z2 = Math.sin(angle + Math.PI) * radius;
        const p2 = new THREE.Vector3(
            x2 + (Math.random()-0.5)*jitter, 
            y + (Math.random()-0.5)*jitter, 
            z2 + (Math.random()-0.5)*jitter
        );

        positions.push(p1);
        positions.push(p2);
    }

    // Create Instanced Mesh for better performance? 
    // Actually, distinct meshes allow easier individual color pulsing without custom shaders for now
    positions.forEach(pos => {
        const mesh = new THREE.Mesh(neuronGeo, neuronMat.clone());
        mesh.position.copy(pos);
        group.add(mesh);
        neurons.push(mesh);
    });

    // 2. Generate Synapses (Connections)
    // Connect close neighbors
    const lineMat = new THREE.LineBasicMaterial({ 
        color: 0xef4444, 
        transparent: true, 
        opacity: 0.15, 
        blending: THREE.AdditiveBlending 
    });
    
    const linesGeo = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    
    // Connect logic: 
    // 1. Connect sequential points in strands (Backbone)
    // 2. Connect cross-strand (Base pairs)
    // 3. Connect random neighbors (Neural density)
    
    for (let i=0; i<positions.length; i++) {
        const p1 = positions[i];
        
        // Check distance to all other points
        for (let j=i+1; j<positions.length; j++) {
            const p2 = positions[j];
            const dist = p1.distanceTo(p2);
            
            // If close enough, connect
            if (dist < 3.5) {
                linePositions.push(p1.x, p1.y, p1.z);
                linePositions.push(p2.x, p2.y, p2.z);
            }
        }
    }
    
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const synapses = new THREE.LineSegments(linesGeo, lineMat);
    group.add(synapses);

    // 3. Floating Particles (Neurotransmitters)
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleVel: {x:number, y:number, z:number}[] = [];

    for(let i=0; i<particleCount; i++) {
        // Start randomly within the cylinder volume
        const r = Math.random() * radius * 1.5;
        const theta = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * heightRange;
        
        particlePos[i*3] = Math.cos(theta) * r;
        particlePos[i*3+1] = y;
        particlePos[i*3+2] = Math.sin(theta) * r;
        
        particleVel.push({
            x: (Math.random()-0.5) * 0.05,
            y: (Math.random()-0.5) * 0.05,
            z: (Math.random()-0.5) * 0.05
        });
    }
    
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        opacity: 0.4
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);


    // --- Animation ---
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const time = Date.now() * 0.001;

      // Rotate entire structure
      group.rotation.y = time * 0.1;
      group.rotation.z = Math.sin(time * 0.5) * 0.05;

      // Pulse Neurons
      neurons.forEach((n, i) => {
          // Random offset based on index
          const pulse = Math.sin(time * 2 + i * 0.5);
          
          if (pulse > 0.8) {
             (n.material as THREE.MeshBasicMaterial).color.setHex(0xef4444); // Flash red
             const scale = 1 + (pulse - 0.8);
             n.scale.set(scale, scale, scale);
          } else {
             (n.material as THREE.MeshBasicMaterial).color.setHex(0x555555); // Dim gray
             n.scale.set(1, 1, 1);
          }
      });
      
      // Move particles
      const positions = particles.geometry.attributes.position.array as Float32Array;
      for(let i=0; i<particleCount; i++) {
          positions[i*3] += particleVel[i].x;
          positions[i*3+1] += particleVel[i].y;
          positions[i*3+2] += particleVel[i].z;
          
          // Reset if out of bounds (rough cylinder check)
          if (Math.abs(positions[i*3+1]) > heightRange/2 + 2) {
              positions[i*3+1] *= -0.9;
          }
      }
      particles.geometry.attributes.position.needsUpdate = true;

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

export default QuantumCore;