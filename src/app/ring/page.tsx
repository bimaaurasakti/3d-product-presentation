'use client'

import RingView from "@/components/views/ring/RingView";
import { Canvas } from "@react-three/fiber";

export default function Ring() {
	return (
		<main>
			<Canvas
				style={{ height: '100vh', width: '100vw', position: "fixed" }}
			>
				<RingView />
			</Canvas>
		</main>
	);
}
