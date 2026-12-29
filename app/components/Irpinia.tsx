'use client'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import AnimatedText from './AnimatedText'
import { useLocale } from '../context/locale'
function FullScreenVideo() {
    const { t } = useLocale()
    const videoRef = useRef<HTMLDivElement | null>(null)
    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger)
        if (!videoRef.current) return

        gsap.from(
            videoRef.current,
            {
                scale: 0.75,
                yPercent: 30,
                scrollTrigger: {
                    trigger: videoRef.current,
                    start: "top bottom",
                    end: "+=100%",
                    scrub: true,
                    pin: "#ariella-container",
                },
            }
        )
    }, [])

    return (
        <section id="irpinia" className=' w-screen py-20 mt-32 '>
            <div
                ref={videoRef}
                className="w-screen rounded-sm h-[60vh] md:h-screen overflow-hidden"
                style={{ transformOrigin: "center center" }}
            >
                <video
                    className="w-screen h-[60vh] md:h-screen object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={t.irpinia.videoLabel}
                >
                    <source src="/media/oleificio_minichiello_irpinia.mov" type="video/mp4" />
                </video>
            </div>
            {/*PAGE CONTENT*/}

            <div className="px-5 my-10 w-screen flex items-center relative justify-center top-0 left-0 pointer-events-none">
                <div className='max-w-[1442px] py-5 md:w-[50vw] text-white'>
                    <AnimatedText >
                        <h2 className="text-white text-3xl font-bold mb-6">{t.irpinia.title}</h2>
                    </AnimatedText>
                    <AnimatedText >
                        <p>
                            {t.irpinia.text}

                        </p>
                    </AnimatedText>
                </div>
            </div>
          

        </section>
    )
}

export default FullScreenVideo
