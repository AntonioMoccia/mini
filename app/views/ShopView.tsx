'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import { useLocale } from '../context/locale';
import { ROUTES } from '../i18n/config';
import { MediaQueryProvider } from '../context/responsive';

export default function ShopView() {
    const { locale, t } = useLocale();
    const contentRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(
            contentRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
        );
    }, []);

    return (
        <MediaQueryProvider>
            <div className="min-h-screen bg-black flex flex-col">
                <NavBar />

                <main className="flex-1 flex items-center justify-center px-5">
                    <div ref={contentRef} className="max-w-2xl text-center">
                        <p className="text-xs tracking-widest uppercase text-[#D6AB5D] font-light mb-6">
                            {t.shop.eyebrow}                        </p>
                        <h1 className="text-4xl md:text-6xl font-light text-white leading-tight mb-8">
                            {t.shop.title}
                        </h1>
                        <p className="text-white/70 font-light leading-relaxed mb-12">
                            {t.shop.text}
                        </p>

                        <Link
                            href={ROUTES.home[locale]}
                            className="inline-flex flex-col items-center gap-1 group"
                        >
                            <span className="text-xs tracking-widest uppercase font-light text-white group-hover:text-[#D6AB5D] transition-colors duration-300">
                                {t.shop.back}
                            </span>
                            <span className="block h-[1.5px] w-full bg-[#D6AB5D]" />
                        </Link>
                    </div>
                </main>

                <Footer />
            </div>
        </MediaQueryProvider>
    );
}
