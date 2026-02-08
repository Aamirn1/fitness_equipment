import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, PerspectiveCamera } from '@react-three/drei';

const TreadmillModel = () => {
    const beltRef = useRef();

    // Rotate the "belt" to simulate movement
    useFrame((state, delta) => {
        if (beltRef.current) {
            beltRef.current.rotation.x += delta * 2;
        }
    });

    return (
        <group rotation={[0.4, -0.4, 0]}>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />

            {/* Main Base */}
            <mesh position={[0, -1, 0]}>
                <boxGeometry args={[3, 0.2, 5]} />
                <meshStandardMaterial color="#333" roughness={0.2} metalness={0.8} />
            </mesh>

            {/* Side Rails */}
            <mesh position={[1.4, -0.5, 0]}>
                <boxGeometry args={[0.2, 1, 5]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>
            <mesh position={[-1.4, -0.5, 0]}>
                <boxGeometry args={[0.2, 1, 5]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>

            {/* Front Console Post */}
            <mesh position={[0, 0, -2.4]}>
                <boxGeometry args={[2.8, 2.5, 0.2]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>

            {/* The Belt (Moving part) */}
            <mesh ref={beltRef} position={[0, -0.89, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 2.8, 32]} rotation={[0, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#111" roughness={1} />
            </mesh>

            {/* Glow Effect / Accent */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh position={[0, 1.2, -2.3]}>
                    <boxGeometry args={[1.5, 0.8, 0.1]} />
                    <meshStandardMaterial
                        color="#ccff00"
                        emissive="#ccff00"
                        emissiveIntensity={2}
                        transparent
                        opacity={0.8}
                    />
                </mesh>
            </Float>

            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#ccff00" />
            <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        </group>
    );
};

export default TreadmillModel;
