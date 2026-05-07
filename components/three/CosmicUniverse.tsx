"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { universeNodes } from "@/lib/aman-data";

type UniverseProps = { activeNode: string; setActiveNode: (id: string) => void };

export default function CosmicUniverse({ activeNode, setActiveNode }: UniverseProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(activeNode);

  useEffect(() => {
    activeRef.current = activeNode;
  }, [activeNode]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const cyanLight = new THREE.PointLight("#00f0ff", 42);
    cyanLight.position.set(3, 5, 4);
    scene.add(cyanLight);
    const emberLight = new THREE.PointLight("#ff5f1f", 22);
    emberLight.position.set(-4, -2, 3);
    scene.add(emberLight);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 3),
      new THREE.MeshStandardMaterial({ color: "#03121f", emissive: "#00f0ff", emissiveIntensity: 0.45, wireframe: true, metalness: 0.8, roughness: 0.2 }),
    );
    scene.add(core);

    const particlePositions = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ size: 0.018, color: "#7cffd4", transparent: true, opacity: 0.62, sizeAttenuation: true }),
    );
    scene.add(particles);

    const planetMeshes = universeNodes.map((node) => {
      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 48, 48),
        new THREE.MeshStandardMaterial({ color: node.color, emissive: node.color, emissiveIntensity: 0.85, roughness: 0.28, metalness: 0.5 }),
      );
      planet.position.set(node.x, node.y, node.z);
      planet.userData.id = node.id;

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.54, 0.006, 16, 120),
        new THREE.MeshBasicMaterial({ color: node.color, transparent: true, opacity: 0.28 }),
      );
      ring.rotation.x = Math.PI / 2;
      planet.add(ring);

      scene.add(planet);
      return planet;
    });

    const points = universeNodes.map((node) => new THREE.Vector3(node.x, node.y, node.z));
    points.forEach((point, index) => {
      const next = points[(index + 1) % points.length];
      const geometry = new THREE.BufferGeometry().setFromPoints([point, next]);
      scene.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: "#00f0ff", transparent: true, opacity: 0.18 })));
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointer = (event: PointerEvent, click = false) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(planetMeshes)[0];
      if (hit?.object.userData.id) {
        setActiveNode(hit.object.userData.id);
        if (click) renderer.domElement.style.cursor = "grabbing";
      }
      renderer.domElement.style.cursor = hit ? "pointer" : "grab";
    };

    const onPointerMove = (event: PointerEvent) => handlePointer(event);
    const onClick = (event: PointerEvent) => handlePointer(event, true);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const delta = clock.getDelta();
      core.rotation.x += delta * 0.18;
      core.rotation.y += delta * 0.26;
      core.scale.setScalar(1 + Math.sin(elapsed * 1.6) * 0.045);
      particles.rotation.y += delta * 0.018;
      scene.rotation.y += delta * 0.035;

      planetMeshes.forEach((planet) => {
        const isActive = planet.userData.id === activeRef.current;
        const material = planet.material as THREE.MeshStandardMaterial;
        const ring = planet.children[0] as THREE.Mesh;
        const ringMaterial = ring.material as THREE.MeshBasicMaterial;
        planet.rotation.y += delta * 0.4;
        planet.scale.lerp(new THREE.Vector3(isActive ? 1.28 : 1, isActive ? 1.28 : 1, isActive ? 1.28 : 1), 0.08);
        material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, isActive ? 1.8 : 0.85, 0.08);
        ringMaterial.opacity = THREE.MathUtils.lerp(ringMaterial.opacity, isActive ? 0.72 : 0.28, 0.08);
      });

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      particleGeometry.dispose();
      planetMeshes.forEach((planet) => {
        planet.geometry.dispose();
        (planet.material as THREE.Material).dispose();
      });
    };
  }, [setActiveNode]);

  return (
    <div ref={mountRef} className="absolute inset-0">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(2,3,10,.58)_68%)]" />
      <div className="pointer-events-auto absolute inset-x-4 bottom-8 flex flex-wrap justify-center gap-3 md:hidden">
        {universeNodes.map((node) => (
          <button key={node.id} onClick={() => setActiveNode(node.id)} className="rounded-full border border-white/15 bg-black/55 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.25em] text-white/80 backdrop-blur transition hover:border-plasma hover:text-plasma">
            {node.label}
          </button>
        ))}
      </div>
    </div>
  );
}
