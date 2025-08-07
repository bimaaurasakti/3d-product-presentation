'use client';

import { ContactShadows, Environment, OrbitControls, OrthographicCamera, PerspectiveCamera, PivotControls, Plane, Scroll, ScrollControls, SpotLight, Stage, useHelper, useScroll } from "@react-three/drei";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { Box3, BoxHelper, DirectionalLightHelper, DoubleSide, Group, MathUtils, Mesh, SpotLightHelper, Vector3 } from "three";
import { GLTFLoader } from "three-stdlib";
import { RingModel } from "../../models/RingModel";
import Overlay from "./Overlay";

export const NUMBER_OF_PAGES = 4;

export default function RingView() {
	// useHelper(spotlightRef, SpotLightHelper, "teal")

	return (
		<>
			<color attach="background" args={['#F5D2CA']} />

			<ambientLight intensity={0.3} />

			<directionalLight
				position={[4, 5, 6]}
				intensity={0.8}
				castShadow
			/>

			{/* <SpotLight castShadow /> */}


			<Environment preset="apartment" />

			{/* <ContactShadows
				position={[0, 0, 0]}
				opacity={0.5}
				width={10}
				height={10}
				blur={1}
				far={10}
			/> */}

			{/* <Stage environment={"apartment"}> */}
			<ScrollControls pages={NUMBER_OF_PAGES} damping={0.25}>
				<ScrollContent />
				<Model />
			</ScrollControls>

			{/* </Stage> */}

			{/* <Plane 
				rotation={[-Math.PI / 2, 0, 0]} 
				position={[0, -2, 0]}
				args={[10, 10]}
				receiveShadow 
			>
				<meshStandardMaterial side={DoubleSide} color="white" />
			</Plane> */}
			<OrbitControls enableZoom={false} />

			{/* Helper */}
			<axesHelper args={[5]} /> 
			<gridHelper />
		</>
	);
}

function Model() {
	const scroll = useScroll()
	const ringModelRef = useRef<Group>(null)
	const camera = useRef(null)

	const baseSpeed = 0.001
	const extraSpeed = useRef(0)
	const scrollPrev = useRef(0)

	useFrame(() => {
		const currentScroll = scroll.offset

		if (!ringModelRef.current) return

		// Hitung selisih scroll (delta)
		const delta = currentScroll - scrollPrev.current

		// Tambahkan extraSpeed berdasarkan delta scroll
		const targetExtra = Math.abs(delta) * 0.1 // bisa disesuaikan kecepatannya

		// Interpolasi extraSpeed ke target
		extraSpeed.current = MathUtils.lerp(extraSpeed.current, targetExtra, 0.2)

		// Update scrollPrev secara perlahan (bukan langsung)
		// Agar efek scroll tidak hilang langsung
		scrollPrev.current = MathUtils.lerp(scrollPrev.current, currentScroll, 0.05)

		// Tambahkan rotasi
		ringModelRef.current.rotation.y += baseSpeed + extraSpeed.current
	})

	// TODOLIST
	// 

	return (
		<>
			<RingModel ref={ringModelRef} position={[0, 0, 0]} />
			<OrthographicCamera ref={camera} makeDefault position={[0, 0, 0]} zoom={80} near={-100} far={100} />
		</>
	)
}

function ScrollContent() {
	const scroll = useScroll();

	const [ opacityFirstSection, setOpacityFirstSection ] = useState(0);
	const [ opacitySecondSection, setOpacitySecondSection ] = useState(0);
	const [ opacityThirdSection, setOpacityThirdSection ] = useState(0);

	useFrame(() => {
		setOpacityFirstSection(0 + scroll.range(0.6 / NUMBER_OF_PAGES, 1 / NUMBER_OF_PAGES));
		setOpacitySecondSection(0 + scroll.range(1.9 / NUMBER_OF_PAGES, 1 / NUMBER_OF_PAGES));
		setOpacityThirdSection(0 + scroll.range(3.2 / NUMBER_OF_PAGES, 1 / NUMBER_OF_PAGES));
	})

	return (
		<Scroll html style={{ width: '100%' }}>
			<section className="h-screen flex flex-col justify-center items-start p-10">
				<div className="w-1/2 flex items-center justify-center">
					<div className="max-w-sm w-full">
						<h1 className="text-black/50 text-4xl">&nbsp;</h1>
					</div>
				</div>
			</section>
			<section className="h-screen flex flex-col justify-center items-start p-10" style={{ opacity: opacityFirstSection }}>
				<div className="w-1/2 flex items-center justify-center">
					<div className="max-w-sm w-full">
						<h1 className="text-black/50 text-4xl"><span className="font-bold uppercase">Scarcity</span> <br /> defines value</h1>
					</div>
				</div>
			</section>
			<section className="h-screen flex flex-col justify-center items-end text-right p-10" style={{ opacity: opacitySecondSection }}>
				<div className="w-1/2 flex items-center justify-center">
					<div className="max-w-sm w-full">
						<h1 className="text-black/50 text-4xl"><br /><span className="font-bold uppercase">few</span> <br /> can have, <br /> many will desire.</h1>
					</div>
				</div>
			</section>
			<section className="h-screen flex flex-col justify-center items-start p-10" style={{ opacity: opacityThirdSection }}>
				<div className="w-1/2 flex items-center justify-center">
					<div className="max-w-sm w-full">
						<h1 className="text-black/50 text-4xl">Get one of <br /> <span className="font-bold uppercase">the rare one.</span></h1>
					</div>
				</div>
			</section>
		</Scroll>
	)
}

