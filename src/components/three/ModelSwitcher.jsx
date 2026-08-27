import { PresentationControls } from '@react-three/drei'
import React, { useRef } from 'react'
import MacModel16 from '../models/Macbook-16'
import MacbookModel14 from '../models/Macbook-14'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'


const ANIMATION_DURATION = 1
const OFFSET_DISTANCE = 5


const fadeMeshes = (group, opacity) => {
    if (!group) return

    group.traverse((child) => {
        if (child.isMesh) {
            child.material.transparent = true
            gsap.to(child.material, { opacity, duration: ANIMATION_DURATION })
        }
    })
}

const moveGroup = (group, x) => {
    if (!group) return
    gsap.to(group.position, { x, duration: ANIMATION_DURATION })
}

const ModelSwitcher = ({ scale, isMobile }) => {
    const smallMacbookRef = useRef()
    const largeMacbookRef = useRef()

    const showLargeMacbook = scale === 0.08 || scale === 0.05

    useGSAP(() => {
        if (showLargeMacbook) {
            moveGroup(smallMacbookRef.current, -OFFSET_DISTANCE)
            moveGroup(largeMacbookRef.current, 0)
            fadeMeshes(smallMacbookRef.current, 0)
            fadeMeshes(largeMacbookRef.current, 1)
            return
        }
        moveGroup(smallMacbookRef.current, 0)
        moveGroup(largeMacbookRef.current, OFFSET_DISTANCE)
        fadeMeshes(smallMacbookRef.current, 1)
        fadeMeshes(largeMacbookRef.current, 0)
    }, [scale])

    const controlConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        // azimuth:[-Infinity,Infinity],
        config: { mass: 1, tension: 0, friction: 26 }
        // polar:[-Math.PI, Math.PI],

    }
    return (
        <>
            <PresentationControls {...controlConfig}>
                <group ref={largeMacbookRef}>
                    <MacModel16 scale={isMobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>
            <PresentationControls {...controlConfig}>
            <group ref={smallMacbookRef}>
                <MacbookModel14 scale={isMobile ? 0.04 : 0.07} />
            </group>
        </PresentationControls>
        </>
    )
}

export default ModelSwitcher