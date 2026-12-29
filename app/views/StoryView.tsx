'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { MediaQueryProvider } from '../context/responsive';
import Image from 'next/image';
import { useLocale } from '../context/locale';
import Gallery from '../components/Gallery';

const GALLERY = ['/media/new/GBI05337.jpg', '/media/new/GBI05400.jpg', '/media/new/GBI05410.jpg'];

export default function StoryView() {
    const { t } = useLocale();
    const headingRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(
            headingRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
        );
    }, []);

    return (
        <MediaQueryProvider>
            <div className="min-h-screen bg-black flex flex-col">
                <NavBar />

                <main className="flex-1 py-32 flex flex-col items-center">
                    <div className="w-full md:w-[80vw] max-w-[1442px] px-5">

                        {/* Heading */}
                        <div ref={headingRef} className="mb-16">
                            <p className="text-xs tracking-widest uppercase text-[#D6AB5D] font-light mb-4">
                                {t.story.eyebrow}                            </p>
                            <h1 className="text-4xl md:text-6xl font-light text-white leading-tight">
                                {t.story.title[0]}<br />{t.story.title[1]}
                            </h1>
                        </div>

                        {/* Il vecchio frantoio */}
                        <section className="mb-20">
                            <h2 className="text-xs tracking-widest uppercase text-[#9e9e9e] font-light mb-8">
                                {t.story.oldMill}
                            </h2>

                            <div className="grid grid-cols-12 gap-6 md:gap-10 items-center">
                                <div className="col-span-12 md:col-span-6">
                                    <div className="relative w-full aspect-4/5 overflow-hidden rounded-sm">
                                        <Image
                                            src="/media/old/GBI05355.jpg"
                                            alt={t.story.oldMillAlt}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-12 md:col-span-6">
                                    <h3 className="text-2xl md:text-4xl font-light text-white leading-tight mb-6">
                                        {t.story.oldMillTitle}
                                    </h3>
                                    <p className="text-white/70 font-light leading-relaxed mb-4">
                                        {t.story.oldMillP1}
                                    </p>
                                    <p className="text-white/70 font-light leading-relaxed">
                                        {t.story.oldMillP2}
                                    </p>
                                </div>
                            </div>

                        </section>

                        {/* Il nuovo frantoio */}
                        <section className="mb-20">
                            <h2 className="text-xs tracking-widest uppercase text-[#9e9e9e] font-light mb-8">
                                {t.story.newMill}
                            </h2>

                            <div className="max-w-3xl mb-10">
                                <h3 className="text-2xl md:text-4xl font-light text-white leading-tight mb-6">
                                    {t.story.newMillTitle}
                                </h3>
                                <p className="text-white/70 font-light leading-relaxed mb-4">
                                    {t.story.newMillP1}
                                </p>
                                <p className="text-white/70 font-light leading-relaxed">
                                    {t.story.newMillP2}
                                </p>
                            </div>

                            <Gallery images={GALLERY.map((src, i) => ({ src, alt: t.story.galleryAlts[i] }))} />
                        </section>

                    </div>
                </main>

                <Footer />
            </div>
        </MediaQueryProvider>
    );
}
