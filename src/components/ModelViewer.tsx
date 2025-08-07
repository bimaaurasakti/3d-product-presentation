'use client';

import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';

export default function ModelViewer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
	return (
		<Canvas 
			camera={{ position: [2, 2, 5], fov: 45 }}
			style={{ height: '100vh', width: '100vw' }}
			shadows
		>
			<color attach="background" args={['#e0e0e0']} />

			<ambientLight intensity={0.3} />

			<directionalLight
				position={[5, 10, 7]}
				intensity={1}
				castShadow
				shadow-mapSize-width={1024}
				shadow-mapSize-height={1024}
			/>
						
			{/* Optional: Ground contact shadow */}
			<ContactShadows
				position={[0, -0.01, 0]}
				opacity={0.5}
				width={10}
				height={10}
				blur={1}
				far={10}
			/>

			{children}

			<axesHelper args={[5]} /> 
			<OrbitControls />
			{/* <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} /> */}
		</Canvas>
	);
}
