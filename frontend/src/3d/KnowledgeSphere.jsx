import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const NODES_DATA = [
  { name: 'React 19', category: 'Frontend', proficiency: 72, color: 0x6366f1, pos: [1.8, 0.6, 0.8] },
  { name: 'JavaScript', category: 'Language', proficiency: 88, color: 0xf59e0b, pos: [1.2, -1.2, 1.4] },
  { name: 'Python 3', category: 'AI / Backend', proficiency: 80, color: 0x3b82f6, pos: [-1.6, 1.1, 0.7] },
  { name: 'Node.js', category: 'Backend', proficiency: 54, color: 0x10b981, pos: [-1.4, -1.3, 0.9] },
  { name: 'SQL DB', category: 'Databases', proficiency: 60, color: 0x06b6d4, pos: [0.3, 1.7, -1.1] },
  { name: 'Algorithms', category: 'CS Core', proficiency: 65, color: 0xa855f7, pos: [0.0, -1.8, -1.2] },
  { name: 'Cloud CI/CD', category: 'DevOps', proficiency: 45, color: 0xec4899, pos: [-1.7, 0.2, -1.3] },
  { name: 'AI / Neural', category: 'Intelligent Systems', proficiency: 40, color: 0x8b5cf6, pos: [1.5, 0.8, -1.2] },
];

export default function KnowledgeSphere({ onNodeClick }) {
  const mountRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeNode, setActiveNode] = useState(NODES_DATA[0]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 500;
    let height = container.clientHeight || 420;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6.2;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Central Knowledge Sphere (Icosahedron Wireframe & Inner Glow)
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // Core Sphere
    const coreGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x7c3aed,
      emissive: 0x4c1d95,
      transparent: true,
      opacity: 0.18,
      shininess: 90,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    // Glowing Inner Seed
    const innerGeo = new THREE.SphereGeometry(0.75, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    sphereGroup.add(innerMesh);

    // 4. Orbiting Skill Nodes
    const nodeMeshes = [];
    const nodeGeo = new THREE.SphereGeometry(0.22, 20, 20);

    NODES_DATA.forEach((data, idx) => {
      const nodeMat = new THREE.MeshStandardMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.8,
      });

      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      mesh.position.set(...data.pos);
      mesh.userData = { ...data, index: idx };
      sphereGroup.add(mesh);
      nodeMeshes.push(mesh);
    });

    // 5. Connection Lines (Neural Network Arcs)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.3,
    });

    const linesGroup = new THREE.Group();
    sphereGroup.add(linesGroup);

    for (let i = 0; i < NODES_DATA.length; i++) {
      for (let j = i + 1; j < NODES_DATA.length; j++) {
        const p1 = new THREE.Vector3(...NODES_DATA[i].pos);
        const p2 = new THREE.Vector3(...NODES_DATA[j].pos);
        if (p1.distanceTo(p2) < 2.9) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
          const line = new THREE.Line(lineGeo, lineMat);
          linesGroup.add(line);
        }
      }
    }

    // 6. Ambient Particle Cloud
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 8;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc4b5fd,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 7. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x7c3aed, 2, 20);
    pointLight1.position.set(4, 4, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x06b6d4, 1.5, 20);
    pointLight2.position.set(-4, -4, 2);
    scene.add(pointLight2);

    // 8. Mouse Raycasting & Parallax
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      targetRotY = mouse.x * 0.45;
      targetRotX = -mouse.y * 0.45;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);

      if (intersects.length > 0) {
        const data = intersects[0].object.userData;
        setHoveredNode(data);
        container.style.cursor = 'pointer';
      } else {
        setHoveredNode(null);
        container.style.cursor = 'default';
      }
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);
      if (intersects.length > 0) {
        const data = intersects[0].object.userData;
        setActiveNode(data);
        onNodeClick?.(data);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // 9. Resize Observer
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Continuous ambient rotation + smooth parallax interpolation
      sphereGroup.rotation.y += (targetRotY + elapsed * 0.12 - sphereGroup.rotation.y) * 0.05;
      sphereGroup.rotation.x += (targetRotX - sphereGroup.rotation.x) * 0.05;

      // Pulse inner core
      const scale = 1 + Math.sin(elapsed * 2) * 0.06;
      innerMesh.scale.set(scale, scale, scale);

      // Rotate particle cloud gently
      particles.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    // 11. Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('click', handleClick);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose Three resources
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, [onNodeClick]);

  return (
    <div className="knowledge-sphere-wrapper" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '380px' }}>
      {/* Interactive WebGL Canvas Viewport */}
      <div ref={mountRef} style={{ width: '100%', height: '100%', minHeight: '380px' }} />

      {/* Floating Interactive Skill Telemetry Badge */}
      <div
        className="knowledge-sphere-badge animate-fade-in"
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          right: '12px',
          background: 'var(--glass-bg)',
          backdropFilter: 'var(--glass-blur)',
          border: '1px solid var(--glass-border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '0.875rem 1.25rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: 'var(--radius-full)',
              background: hoveredNode ? `#${hoveredNode.color.toString(16)}` : 'var(--color-primary)',
              boxShadow: '0 0 10px currentColor',
            }}
          />
          <div>
            <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}>
              {hoveredNode?.category || activeNode?.category || 'Knowledge Graph'}
            </span>
            <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-text-primary)', margin: 0 }}>
              {hoveredNode?.name || activeNode?.name || 'Explore Connected Skills'}
            </h4>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Mastery</span>
          <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 800, color: 'var(--color-primary)' }}>
            {hoveredNode?.proficiency || activeNode?.proficiency || 72}%
          </div>
        </div>
      </div>
    </div>
  );
}
