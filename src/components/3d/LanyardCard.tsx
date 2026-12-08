import React, { useRef, useState, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createCardTextures } from './CardTextures';

interface LanyardCardProps {
  themeColor: string;
  themeBg: string;
}

export const LanyardCard: React.FC<LanyardCardProps> = ({ themeColor, themeBg }) => {
  const cardGroupRef = useRef<THREE.Group>(null);
  const cardMeshRef = useRef<THREE.Group>(null);
  const strapMeshRef = useRef<THREE.Mesh>(null);
  const tagRef = useRef<THREE.Group>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPlanePoint, setDragPlanePoint] = useState(new THREE.Vector3());

  // Physics state
  const pos = useRef(new THREE.Vector3(0, -0.6, 0));
  const vel = useRef(new THREE.Vector3(0, 0, 0));
  const rot = useRef(new THREE.Euler(0, 0, 0));

  // Anchor at top where lanyard hangs from
  const anchor = useMemo(() => new THREE.Vector3(0, 3.2, 0), []);

  // Textures generated for current theme
  const { frontTexture, backTexture, strapTexture } = useMemo(() => {
    return createCardTextures({
      themeColor,
      themeBg,
      name: 'Esakkiraj S',
      role: 'QA Engineer',
      idNumber: 'QA-2026',
      photoUrl: '/photo.jpg',
    });
  }, [themeColor, themeBg]);

  // Ribbon strap geometry created along points
  const strapGeometry = useMemo(() => {
    return new THREE.PlaneGeometry(0.24, 1, 1, 32);
  }, []);

  // Mouse drag event handlers
  const onPointerDown = (e: any) => {
    e.stopPropagation();
    setIsDragging(true);
    if (e.point) {
      setDragPlanePoint(new THREE.Vector3(e.point.x, e.point.y, 0));
    }
  };

  const onPointerUp = () => {
    setIsDragging(false);
  };

  const onPointerMove = (e: any) => {
    if (isDragging && e.point) {
      // Clamp drag bounds so card stays in view
      const targetX = Math.max(-2.5, Math.min(2.5, e.point.x));
      const targetY = Math.max(-2.2, Math.min(1.2, e.point.y));
      setDragPlanePoint(new THREE.Vector3(targetX, targetY, 0));
    }
  };

  useEffect(() => {
    const handleGlobalUp = () => setIsDragging(false);
    window.addEventListener('pointerup', handleGlobalUp);
    return () => window.removeEventListener('pointerup', handleGlobalUp);
  }, []);

  // Physics simulation loop
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // If dragging: pull card toward pointer with elastic dampening
    if (isDragging) {
      const force = dragPlanePoint.clone().sub(pos.current).multiplyScalar(35);
      vel.current.add(force.multiplyScalar(dt));
      vel.current.multiplyScalar(0.75); // strong friction while held
    } else {
      // Resting equilibrium position
      const restPos = new THREE.Vector3(0, -0.6, 0);

      // Idle gentle floating breeze when not dragged
      const time = state.clock.getElapsedTime();
      const breeze = new THREE.Vector3(
        Math.sin(time * 1.5) * 0.08,
        Math.cos(time * 2.0) * 0.04,
        Math.sin(time * 1.2) * 0.06
      );

      // Spring force returning to anchor
      const spring = restPos.clone().add(breeze).sub(pos.current).multiplyScalar(14);

      // Gravity pull downwards
      const gravity = new THREE.Vector3(0, -9.8 * 0.15, 0);

      vel.current.add(spring.add(gravity).multiplyScalar(dt));
      vel.current.multiplyScalar(0.92); // air resistance dampening
    }

    // Integrate position
    pos.current.add(vel.current.clone().multiplyScalar(dt));

    // Calculate dynamic tilt/swing angle based on velocity & displacement
    const targetRotZ = -vel.current.x * 0.18;
    const targetRotX = vel.current.y * 0.12 + Math.sin(state.clock.elapsedTime * 1.8) * 0.05;
    const targetRotY = (isFlipped ? Math.PI : 0) + vel.current.x * 0.1;

    // Smooth rotation interpolation
    rot.current.z += (targetRotZ - rot.current.z) * 8 * dt;
    rot.current.x += (targetRotX - rot.current.x) * 8 * dt;
    rot.current.y += (targetRotY - rot.current.y) * 10 * dt;

    if (cardGroupRef.current) {
      cardGroupRef.current.position.copy(pos.current);
      cardGroupRef.current.rotation.set(rot.current.x, rot.current.y, rot.current.z);
    }

    // Update lanyard strap mesh along curve from anchor to top of card clip
    if (strapMeshRef.current && cardGroupRef.current) {
      const clipWorldPos = new THREE.Vector3(0, 1.7, 0);
      clipWorldPos.applyEuler(rot.current).add(pos.current);

      // Create a curve with 4 control points for a realistic sagging rope
      const midPoint1 = anchor.clone().lerp(clipWorldPos, 0.33);
      midPoint1.x += vel.current.x * 0.06;
      midPoint1.z += vel.current.z * 0.06;

      const midPoint2 = anchor.clone().lerp(clipWorldPos, 0.66);
      midPoint2.x += vel.current.x * 0.08;
      midPoint2.z += vel.current.z * 0.08;

      const curve = new THREE.CatmullRomCurve3([
        anchor,
        midPoint1,
        midPoint2,
        clipWorldPos
      ]);

      const points = curve.getPoints(32);
      const geom = strapMeshRef.current.geometry as THREE.PlaneGeometry;
      const positions = geom.attributes.position;

      const strapWidth = 0.16;

      for (let i = 0; i <= 32; i++) {
        const pt = points[i];
        
        // Left vertex
        positions.setXYZ(i * 2, pt.x - strapWidth, pt.y, pt.z);
        // Right vertex
        positions.setXYZ(i * 2 + 1, pt.x + strapWidth, pt.y, pt.z);
      }
      positions.needsUpdate = true;
    }

    // Animate badge hanging tag
    if (tagRef.current) {
      tagRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2.5) * 0.12 - rot.current.z * 0.5;
    }
  });

  return (
    <group
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* Dynamic Lanyard Strap Ribbon */}
      <mesh ref={strapMeshRef} geometry={strapGeometry}>
        <meshStandardMaterial
          map={strapTexture}
          side={THREE.DoubleSide}
          roughness={0.65}
          metalness={0.1}
        />
      </mesh>

      {/* Hanging "OPEN TO WORK" Tag on Strap */}
      <group ref={tagRef} position={[0.22, 1.4, 0.02]}>
        {/* Metal ring attachment */}
        <mesh position={[-0.08, 0.18, 0]}>
          <torusGeometry args={[0.04, 0.008, 12, 24]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Tag Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.34, 0.38, 0.02]} />
          <meshStandardMaterial color="#047857" roughness={0.3} metalness={0.2} />
        </mesh>
        {/* Tag glowing dot */}
        <mesh position={[0, 0.08, 0.015]}>
          <circleGeometry args={[0.04, 16]} />
          <meshBasicMaterial color="#34D399" />
        </mesh>
      </group>

      {/* Main 3D Card Group */}
      <group
        ref={cardGroupRef}
        onPointerDown={onPointerDown}
        onClick={() => setIsFlipped((prev) => !prev)}
        onDoubleClick={() => setIsFlipped((prev) => !prev)}
      >
        {/* Metallic Clip at the top of the ID card */}
        <group position={[0, 1.72, 0]}>
          {/* Swivel metal cylinder */}
          <mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 0.32, 24]} />
            <meshStandardMaterial color="#D1D5DB" metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Metal clip clasp */}
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[0.28, 0.18, 0.09]} />
            <meshStandardMaterial color="#9CA3AF" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Spring clip jaw */}
          <mesh position={[0, -0.12, 0.04]}>
            <boxGeometry args={[0.2, 0.1, 0.04]} />
            <meshStandardMaterial color="#6B7280" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* 3D Card Body (Dimensions: 2.3 x 3.45 x 0.05 units) */}
        <group ref={cardMeshRef} position={[0, 0, 0]}>
          {/* Front Face of ID Card */}
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[2.3, 3.45]} />
            <meshStandardMaterial
              map={frontTexture}
              roughness={0.22}
              metalness={0.1}
            />
          </mesh>

          {/* Back Face of ID Card */}
          <mesh position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[2.3, 3.45]} />
            <meshStandardMaterial
              map={backTexture}
              roughness={0.25}
              metalness={0.1}
            />
          </mesh>

          {/* Card Plastic Core Border Edge */}
          <mesh>
            <boxGeometry args={[2.32, 3.47, 0.05]} />
            <meshStandardMaterial color="#0A0F1D" roughness={0.3} metalness={0.2} />
          </mesh>

          {/* Subtle Glass Sheen Plate */}
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[2.28, 3.43]} />
            <meshStandardMaterial
              transparent={true}
              opacity={0.08}
              color="#FFFFFF"
              roughness={0.1}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};
