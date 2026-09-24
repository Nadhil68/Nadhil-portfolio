import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PORTFOLIO_DATA, SkillNode } from '../data/portfolio';
import { Sparkles, Terminal, Layers, Database, Wrench } from 'lucide-react';

interface ConstellationNode {
  skill: SkillNode;
  position: THREE.Vector3;
  mesh?: THREE.Mesh;
  sprite?: THREE.Sprite;
}

export default function InteractiveSkillsConstellation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(PORTFOLIO_DATA.skills[0]);
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(null);

  const skillsList = PORTFOLIO_DATA.skills;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    // Central Core Orb
    const coreGeo = new THREE.SphereGeometry(0.85, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x1e293b,
      roughness: 0.2,
      metalness: 0.8,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    constellationGroup.add(coreMesh);

    // Glowing core wireframe
    const coreWireGeo = new THREE.IcosahedronGeometry(0.95, 2);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    constellationGroup.add(coreWire);

    // Distribute skills in a 3D Fibonacci sphere
    const nodeCount = skillsList.length;
    const radius = 3.2;
    const nodes: ConstellationNode[] = [];
    const nodeMeshes: THREE.Mesh[] = [];

    const sphereGeo = new THREE.SphereGeometry(0.18, 16, 16);

    const categoryColors: Record<string, number> = {
      core: 0x38bdf8, // light blue
      frontend: 0x10b981, // emerald
      backend: 0xf59e0b, // amber
      database: 0x818cf8, // indigo
      tool: 0xe2e8f0, // slate
    };

    skillsList.forEach((skill, i) => {
      // Golden spiral distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + 5 ** 0.5) * (i + 0.5);

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const pos = new THREE.Vector3(x, y, z);

      const nodeMat = new THREE.MeshStandardMaterial({
        color: categoryColors[skill.category] || 0xffffff,
        emissive: categoryColors[skill.category] || 0xffffff,
        emissiveIntensity: 0.6,
        roughness: 0.3,
        metalness: 0.7,
      });

      const mesh = new THREE.Mesh(sphereGeo, nodeMat);
      mesh.position.copy(pos);
      mesh.userData = { skillIndex: i, skill };
      constellationGroup.add(mesh);
      nodeMeshes.push(mesh);

      nodes.push({ skill, position: pos, mesh });
    });

    // Connection Lines between nodes
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.35,
    });

    // Connect close neighbors
    const linePositions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 2.6) {
          linePositions.push(
            nodes[i].position.x, nodes[i].position.y, nodes[i].position.z,
            nodes[j].position.x, nodes[j].position.y, nodes[j].position.z
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    constellationGroup.add(lines);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(3.2, 0.015, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.2,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.3;
    constellationGroup.add(ring);

    // Lights
    const light1 = new THREE.PointLight(0x38bdf8, 2, 10);
    light1.position.set(3, 4, 3);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xf59e0b, 1.8, 10);
    light2.position.set(-3, -3, 3);
    scene.add(light2);

    const ambLight = new THREE.AmbientLight(0x1e293b, 1.5);
    scene.add(ambLight);

    // Interactive Raycasting & Mouse Drag Rotation
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationVelocity = { x: 0.003, y: 0.004 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        constellationGroup.rotation.y += deltaX * 0.007;
        constellationGroup.rotation.x += deltaY * 0.007;

        rotationVelocity = { x: deltaY * 0.0008, y: deltaX * 0.0008 };
        previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        // Raycast hover check
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(nodeMeshes);

        if (intersects.length > 0) {
          const hoveredMesh = intersects[0].object as THREE.Mesh;
          const skill = hoveredMesh.userData.skill as SkillNode;
          setHoveredSkill(skill);
        } else {
          setHoveredSkill(null);
        }
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);
      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object as THREE.Mesh;
        const skill = clickedMesh.userData.skill as SkillNode;
        setSelectedSkill(skill);
      }
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('click', onClick);

    // Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let reqId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        // Apply inertia + natural slow orbital drift
        constellationGroup.rotation.y += rotationVelocity.y + 0.0025;
        constellationGroup.rotation.x += rotationVelocity.x;
        rotationVelocity.x *= 0.96;
        rotationVelocity.y *= 0.96;
      }

      coreWire.rotation.y = -elapsed * 0.15;
      coreMesh.rotation.y = elapsed * 0.08;

      // Pulse active/hovered node
      nodeMeshes.forEach((mesh) => {
        const skill = mesh.userData.skill as SkillNode;
        const isCurrent = skill.name === selectedSkill.name || skill.name === hoveredSkill?.name;
        const isCategoryMatch = activeCategory === 'all' || skill.category === activeCategory;

        const targetScale = isCurrent ? 1.6 : isCategoryMatch ? 1.0 : 0.45;
        mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isCurrent ? 1.5 : isCategoryMatch ? 0.6 : 0.15;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      sphereGeo.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeCategory, selectedSkill, hoveredSkill]);

  const activeFocusSkill = hoveredSkill || selectedSkill;

  return (
    <div className="relative w-full rounded-2xl bg-zinc-950/70 border border-white/[0.07] overflow-hidden backdrop-blur-md">
      {/* Category filter tabs (functional buttons with active/inactive states) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/[0.06] bg-black/40">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs uppercase font-mono tracking-widest text-slate-400">
            Interactive Constellation
          </span>
          <span className="text-xs text-zinc-600">·</span>
          <span className="text-xs text-zinc-500 font-mono">Drag to Rotate · Click Node to Inspect</span>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-zinc-900/80 rounded-lg border border-white/[0.05]">
          {[
            { id: 'all', label: 'All Tech' },
            { id: 'core', label: 'Languages' },
            { id: 'frontend', label: 'Front-End' },
            { id: 'backend', label: 'Back-End' },
            { id: 'database', label: 'Database' },
            { id: 'tool', label: 'Tools' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas Area */}
      <div className="relative w-full h-[460px] md:h-[540px] cursor-grab active:cursor-grabbing">
        <div ref={containerRef} className="w-full h-full" />

        {/* Selected Skill Detail Floating Panel */}
        <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 pointer-events-auto bg-black/75 backdrop-blur-md p-5 rounded-xl border border-white/10 shadow-2xl transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase">
              {activeFocusSkill.category === 'core' && <Terminal className="w-3.5 h-3.5 text-sky-400" />}
              {activeFocusSkill.category === 'frontend' && <Layers className="w-3.5 h-3.5 text-emerald-400" />}
              {activeFocusSkill.category === 'backend' && <Layers className="w-3.5 h-3.5 text-amber-400" />}
              {activeFocusSkill.category === 'database' && <Database className="w-3.5 h-3.5 text-indigo-400" />}
              {activeFocusSkill.category === 'tool' && <Wrench className="w-3.5 h-3.5 text-zinc-400" />}
              <span>{activeFocusSkill.category.toUpperCase()} NODE</span>
            </div>
            <span className="text-[11px] font-mono text-amber-400/90 bg-amber-400/10 px-2 py-0.5 rounded">
              VERIFIED RESUME STACK
            </span>
          </div>

          <h4 className="text-xl font-display font-bold text-white tracking-tight">
            {activeFocusSkill.name}
          </h4>
          <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
            {activeFocusSkill.relevance}
          </p>

          <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>M. Kumarasamy CE · CS Eng</span>
            <span className="text-zinc-400">Interactive Node</span>
          </div>
        </div>
      </div>

      {/* Static Unboxed Skill Bar (for accessibility & zero-latency scan) */}
      <div className="p-6 border-t border-white/[0.06] bg-zinc-950/90">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
          Complete Documented Stack & Tooling
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-zinc-300">
          {skillsList.map((skill, index) => (
            <button
              key={skill.name}
              onClick={() => setSelectedSkill(skill)}
              className={`hover:text-amber-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                selectedSkill.name === skill.name ? 'text-amber-400 font-semibold' : 'text-zinc-400'
              }`}
            >
              <span>{skill.name}</span>
              {index < skillsList.length - 1 && (
                <span className="text-zinc-700 select-none" aria-hidden="true">
                  ·
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
