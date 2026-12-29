'use client';
import Image from 'next/image';
import Script from 'next/script';
import { useLocale } from '../context/locale';
import { SOCIAL_LINKS } from '../lib/site';

const socials = [
    {
        name: 'Instagram',
        href: '#',
        hidden: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: SOCIAL_LINKS.facebook,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        name: 'WhatsApp',
        href: '#',
        hidden: true,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
        ),
    },
];

const phones = [
    { key: 'phone', number: '0825 446124', href: 'tel:+390825446124' },
    { key: 'mobile', number: '327 568 0991', href: 'tel:+393275680991' },
] as const;

export default function Footer() {
    const { t } = useLocale();
    const legalLinks = [
        { name: t.footer.privacy, href: t.footer.privacyUrl },
        { name: t.footer.cookies, href: t.footer.cookiesUrl },
    ];

    return (
        <footer className="w-full bg-black py-12 px-8 md:px-12">
            {/* Dati aziendali */}
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 pb-8 mb-8 border-b border-white/10 text-[#9e9e9e] text-sm font-light leading-relaxed text-center md:text-left">
                <div>
                    <Image
                        src="/media/logo.svg"
                        width={32}
                        height={32}
                        alt={t.logoAlt}
                        className="mx-auto md:mx-0 mb-6"
                    />
                    <address className="not-italic">
                        <p className="text-white">Oleificio di Minichiello Franco e C. S.n.c.</p>
                        <p>Contrada Bosco, 11</p>
                        <p>{t.footer.city}</p>
                    </address>
                </div>
                <div className="md:text-right">
                    <p>{t.footer.vat}</p>
                    {phones.map(({ key, number, href }) => (
                        <p key={href}>
                            {t.footer[key]}:{' '}
                            <a href={href} className="whitespace-nowrap hover:text-[#D6AB5D] transition-colors duration-300">
                                {t.footer.phonePrefix}{number}
                            </a>
                        </p>
                    ))}
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Copyright */}
                <p className="text-[#9e9e9e] text-xs tracking-widest uppercase font-light text-center">
                    © {new Date().getFullYear()} Oleificio Minichiello. {t.footer.rights}
                </p>

                {/* Link legali iubenda (aperti in overlay da iubenda.js) */}
                <div className="flex items-center gap-6">
                    {legalLinks.map(({ name, href }) => (
                        <a
                            key={name}
                            href={href}
                            title={name}
                            className="iubenda-nostyle iubenda-noiframe iubenda-embed text-[#9e9e9e] text-xs tracking-widest uppercase font-light hover:text-[#D6AB5D] transition-colors duration-300"
                        >
                            {name}
                        </a>
                    ))}
                </div>

                {/* Social icons */}
                <div className="flex items-center gap-6">
                    {socials.filter(link => !link.hidden).map(({ name, href, icon }) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={name}
                            className="text-[#9e9e9e] hover:text-[#D6AB5D] transition-colors duration-300"
                        >
                            {icon}
                        </a>
                    ))}
                </div>
            </div>

            <Script id="iubenda-embed" src="https://cdn.iubenda.com/iubenda.js" strategy="lazyOnload" />
        </footer>
    );
}
