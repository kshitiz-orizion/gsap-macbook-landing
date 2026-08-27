import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaQuery } from 'react-responsive'
import { performanceImages, performanceImgPositions } from '../constants'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const Performance = () => {
    const sectionRef = useRef(null)
    const isMobile = useMediaQuery({ maxWidth: 1023 })
    const contentRef = useRef(null);


    useGSAP(() => {
        gsap.fromTo('.content p', { opacity: 0, y: 10 }, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '.content p',
                start: "top bottom",
                end: "top center",
                scrub: true,
                invalidateOnRefresh: true,
            },
        })
                    if (!isMobile) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",   // animation begins the moment the section enters the viewport
                        end: "+=100%",     // finishes exactly as the section fully leaves the viewport
                        scrub: true,
                        pin: true,
                        pinSpacing: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                })

                performanceImgPositions.forEach((pos) => {
                    if (pos.id === "p5") return // skip p5

                    const el = sectionRef.current.querySelector(`.${pos.id}`)
                    if (!el) return

                    const fromVars = {
                        opacity: 0,
                        scale: 0.6,
                        left: pos.left !== undefined ? "50%" : undefined,
                        right: pos.right !== undefined ? "50%" : undefined,
                        bottom: "0%",
                    }

                    const toVars = { opacity: 1, scale: 1, ease: "power1.in" }
                    if (pos.left !== undefined) toVars.left = `${pos.left}%`
                    if (pos.right !== undefined) toVars.right = `${pos.right}%`
                    if (pos.bottom !== undefined) toVars.bottom = `${pos.bottom}%`
                    if (pos.transform !== undefined) toVars.transform = pos.transform

                    // single fromTo per image, avoids the from/to conflict that caused the snap
                    tl.fromTo(el, fromVars, toVars, 0) // all images share time 0 of this scrubbed timeline
                })
            }
    }, [isMobile])

    return (
        <section id="performance">
            <h2>Next Level graphics and performance. Game on.</h2>
            <div className="wrapper" ref={sectionRef}>
                {performanceImages.map((image) => (
                    <img
                        src={image.src}
                        key={image.id}
                        alt={image.id}
                        className={image.id}
                    />
                ))}
            </div>
            <div className="content" ref={contentRef}>
                <p>
                    Run graphics-intensive workflows with a responsiveness
                    that keeps up with your imagination. The M4 family of chips
                    features a GPU with second-generation hardware-
                    accelerated ray tracing engine that renders image faster, so{" "}
                    <span className="text-white">
                        gaming feels more immersive and realistic than ever
                    </span>{" "}
                    . And Dynamic Caching optimizes fast on-chip memory to
                    dramatically increase average GPU utilization --- driving a huge
                    performance boost for the most demanding pro apps and games
                </p>
            </div>
        </section>
    )
}

export default Performance