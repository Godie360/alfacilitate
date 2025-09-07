"use client"

import { useRef, useEffect, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei"
import { useTheme } from "next-themes"
import * as THREE from "three"

// Ensure BatchedMesh is available to prevent errors in three-mesh-bvh
if (typeof THREE.BatchedMesh === 'undefined') {
  (THREE as any).BatchedMesh = class BatchedMesh {};
}

// Neural Network Node component with pulsing effect
function Node({ position, color, size = 0.2, pulseSpeed = 1 }: { 
  position: [number, number, number], 
  color: string, 
  size?: number,
  pulseSpeed?: number 
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialSize = size;

  // Animate the node with pulsing effect and slight position movement
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Pulsing size effect
      const pulse = Math.sin(clock.getElapsedTime() * pulseSpeed) * 0.1 + 1;
      meshRef.current.scale.set(pulse, pulse, pulse);

      // Subtle position movement
      const time = clock.getElapsedTime();
      meshRef.current.position.x = position[0] + Math.sin(time * 0.5) * 0.03;
      meshRef.current.position.y = position[1] + Math.cos(time * 0.7) * 0.03;
      meshRef.current.position.z = position[2] + Math.sin(time * 0.3) * 0.03;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[initialSize, 24, 24]}>
      <MeshDistortMaterial 
        color={color} 
        attach="material" 
        distort={0.3} 
        speed={2} 
        roughness={0.2}
        metalness={0.9}
        emissive={color}
        emissiveIntensity={0.4}
      />
    </Sphere>
  )
}

// Connection Line between nodes with animated effect
function Connection({ start, end, color }: { 
  start: [number, number, number], 
  end: [number, number, number], 
  color: string 
}) {
  const ref = useRef<THREE.Line>(null);
  const [startVec] = useState(new THREE.Vector3(...start));
  const [endVec] = useState(new THREE.Vector3(...end));
  const [length] = useState(startVec.distanceTo(endVec));

  // Create points for the line
  useEffect(() => {
    if (ref.current) {
      const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      ref.current.geometry = geometry;
    }
  }, [start, end]);

  // Animate the line with pulsing opacity and width
  useFrame(({ clock }) => {
    if (ref.current && ref.current.material) {
      const time = clock.getElapsedTime();

      // Pulsing opacity effect
      const material = ref.current.material as THREE.LineBasicMaterial;
      material.opacity = (Math.sin(time * 2) * 0.2 + 0.6);

      // Flowing effect along the line (future enhancement)
      // This would require a custom shader material
    }
  });

  return (
    <primitive object={new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...start),
        new THREE.Vector3(...end)
      ]),
      new THREE.LineBasicMaterial({
        color: color,
        opacity: 0.6,
        transparent: true,
        linewidth: 1
      })
    )} ref={ref} />
  );
}

// Neural Network Mesh
function NeuralNetworkMesh() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const groupRef = useRef<THREE.Group>(null)

  // Colors based on theme
  const primaryColor = isDark ? "#38bdf8" : "#0284c7"
  const secondaryColor = isDark ? "#a78bfa" : "#7c3aed"

  // Create nodes for each layer (expanded for more complexity)
  const inputLayer = [
    [-2.5, 1.2, 0],
    [-2.5, 0.4, 1.2],
    [-2.5, -0.4, 0.8],
    [-2.5, -1.2, 0],
    [-2.5, -0.4, -0.8],
    [-2.5, 0.4, -1.2]
  ] as [number, number, number][]

  const hiddenLayer1 = [
    [-1.5, 1.8, 0.6],
    [-1.5, 1.2, 1.5],
    [-1.5, 0.6, 1.8],
    [-1.5, 0, 2],
    [-1.5, -0.6, 1.8],
    [-1.5, -1.2, 1.5],
    [-1.5, -1.8, 0.6],
    [-1.5, -2, 0],
    [-1.5, -1.8, -0.6],
    [-1.5, -1.2, -1.5],
    [-1.5, -0.6, -1.8],
    [-1.5, 0, -2],
    [-1.5, 0.6, -1.8],
    [-1.5, 1.2, -1.5],
    [-1.5, 1.8, -0.6],
    [-1.5, 2, 0]
  ] as [number, number, number][]

  const hiddenLayer2 = [
    [0, 1.8, 0.6],
    [0, 1.2, 1.5],
    [0, 0.6, 1.8],
    [0, 0, 2],
    [0, -0.6, 1.8],
    [0, -1.2, 1.5],
    [0, -1.8, 0.6],
    [0, -2, 0],
    [0, -1.8, -0.6],
    [0, -1.2, -1.5],
    [0, -0.6, -1.8],
    [0, 0, -2],
    [0, 0.6, -1.8],
    [0, 1.2, -1.5],
    [0, 1.8, -0.6],
    [0, 2, 0]
  ] as [number, number, number][]

  const hiddenLayer3 = [
    [1.5, 1.5, 0.5],
    [1.5, 1.0, 1.2],
    [1.5, 0.5, 1.5],
    [1.5, -0.5, 1.5],
    [1.5, -1.0, 1.2],
    [1.5, -1.5, 0.5],
    [1.5, -1.5, -0.5],
    [1.5, -1.0, -1.2],
    [1.5, -0.5, -1.5],
    [1.5, 0.5, -1.5],
    [1.5, 1.0, -1.2],
    [1.5, 1.5, -0.5]
  ] as [number, number, number][]

  const outputLayer = [
    [2.5, 1.2, 0],
    [2.5, 0.4, 1.2],
    [2.5, -0.4, 0.8],
    [2.5, -1.2, 0],
    [2.5, -0.4, -0.8],
    [2.5, 0.4, -1.2]
  ] as [number, number, number][]

  // Enhanced animation with more complex movement
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const time = clock.getElapsedTime();

      // Smooth rotation on multiple axes
      groupRef.current.rotation.y = time * 0.15;
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.3;
      groupRef.current.rotation.z = Math.sin(time * 0.1) * 0.05;

      // Subtle floating movement
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;

      // Subtle scaling "breathing" effect
      const scale = Math.sin(time * 0.3) * 0.05 + 1;
      groupRef.current.scale.set(scale, scale, scale);
    }
  })

  return (
    <group ref={groupRef}>
      {/* Input Layer Nodes */}
      {inputLayer.map((pos, i) => (
        <Node 
          key={`input-${i}`} 
          position={pos} 
          color={primaryColor} 
          size={0.18} 
          pulseSpeed={0.8 + i * 0.1}
        />
      ))}

      {/* Hidden Layer 1 Nodes */}
      {hiddenLayer1.map((pos, i) => (
        <Node 
          key={`hidden1-${i}`} 
          position={pos} 
          color={secondaryColor} 
          size={0.12} 
          pulseSpeed={1.2 + (i % 5) * 0.1}
        />
      ))}

      {/* Hidden Layer 2 Nodes */}
      {hiddenLayer2.map((pos, i) => (
        <Node 
          key={`hidden2-${i}`} 
          position={pos} 
          color={secondaryColor} 
          size={0.12} 
          pulseSpeed={1.0 + (i % 4) * 0.15}
        />
      ))}

      {/* Hidden Layer 3 Nodes */}
      {hiddenLayer3.map((pos, i) => (
        <Node 
          key={`hidden3-${i}`} 
          position={pos} 
          color={secondaryColor} 
          size={0.14} 
          pulseSpeed={0.9 + (i % 3) * 0.2}
        />
      ))}

      {/* Output Layer Nodes */}
      {outputLayer.map((pos, i) => (
        <Node 
          key={`output-${i}`} 
          position={pos} 
          color={primaryColor} 
          size={0.18} 
          pulseSpeed={0.7 + i * 0.12}
        />
      ))}

      {/* Connections between layers - Selective connections to avoid overcrowding */}
      {/* Input to Hidden 1 - Connect each input to a subset of hidden nodes */}
      {inputLayer.flatMap((start, i) => 
        hiddenLayer1
          .filter((_, j) => j % 2 === i % 2 || j % 3 === i % 3) // Connect to every 2nd or 3rd node based on index
          .map((end, j) => (
            <Connection 
              key={`in-h1-${i}-${j}`} 
              start={start} 
              end={end} 
              color={primaryColor} 
            />
          ))
      )}

      {/* Hidden 1 to Hidden 2 - Connect each hidden1 to a subset of hidden2 nodes */}
      {hiddenLayer1.flatMap((start, i) => 
        hiddenLayer2
          .filter((_, j) => j % 3 === i % 3 || j % 4 === i % 4) // Connect to every 3rd or 4th node
          .map((end, j) => (
            <Connection 
              key={`h1-h2-${i}-${j}`} 
              start={start} 
              end={end} 
              color={secondaryColor} 
            />
          ))
      )}

      {/* Hidden 2 to Hidden 3 - Connect each hidden2 to a subset of hidden3 nodes */}
      {hiddenLayer2.flatMap((start, i) => 
        hiddenLayer3
          .filter((_, j) => j % 2 === i % 2 || j % 3 === i % 3) // Connect to every 2nd or 3rd node
          .map((end, j) => (
            <Connection 
              key={`h2-h3-${i}-${j}`} 
              start={start} 
              end={end} 
              color={secondaryColor} 
            />
          ))
      )}

      {/* Hidden 3 to Output - Connect each hidden3 to all output nodes */}
      {hiddenLayer3.flatMap((start, i) => 
        outputLayer
          .filter((_, j) => j % 2 === i % 2) // Connect to every 2nd output node
          .map((end, j) => (
            <Connection 
              key={`h3-out-${i}-${j}`} 
              start={start} 
              end={end} 
              color={primaryColor} 
            />
          ))
      )}
    </group>
  )
}

// Scene setup with camera controls
function Scene() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, 8);
  }, [camera]);

  return (
    <>
      {/* Enhanced lighting for better visual appearance */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.4} color="#a0a0ff" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />

      {/* Add subtle fog for depth */}
      <fog attach="fog" args={['#000000', 10, 25]} />

      {/* Neural network visualization */}
      <NeuralNetworkMesh />

      {/* Camera controls */}
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        enableRotate={true}
        rotateSpeed={0.5}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// Main ThreeScene component
export default function ThreeScene() {
  // State to track if component is mounted
  const [isMounted, setIsMounted] = useState(false);

  // Only render on client-side after component is mounted
  useEffect(() => {
    // Ensure we're in a browser environment
    if (typeof window !== 'undefined') {
      setIsMounted(true);
    }

    // Cleanup function
    return () => {
      setIsMounted(false);
    };
  }, []);

  // Don't render anything on server-side or before mounting
  if (!isMounted) {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/20 to-secondary-900/20 dark:from-primary-900/40 dark:to-secondary-900/40" />
    );
  }

  // Use a simple div wrapper to avoid React 18 reconciliation issues
  return (
    <div className="absolute inset-0">
      {isMounted && (
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 50 }}>
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
