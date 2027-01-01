"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/5-minutenregel-kliniek-leadopvolging-snelheid.jpg": "/images/blog/5-minutenregel-kliniek-leadopvolging-snelheid-2.jpg",
    "/images/blog/5-minutenregel-kliniek-leadresponse.jpg": "/images/blog/5-minutenregel-kliniek-leadresponse-2.jpg",
    "/images/blog/acne-littekenherstel-kliniek-specialisme.jpg": "/images/blog/acne-littekenherstel-kliniek-specialisme-2.jpg",
    "/images/blog/administratieve-druk-verlagen.jpg": "/images/blog/administratieve-druk-verlagen-2.jpg",
    "/images/blog/administratieve-druk-verlagen.png": "/images/blog/administratieve-druk-verlagen-2.jpg",
    "/images/blog/afspraakherinneringen-kliniek-minder-no-shows.jpg": "/images/blog/afspraakherinneringen-kliniek-minder-no-shows-2.jpg",
    "/images/blog/ai-overviews-zero-click-kliniek.jpg": "/images/blog/ai-overviews-zero-click-kliniek-2.jpg",
    "/images/blog/ai-telefonist-trainen-kliniek-wat-hij-zegt.jpg": "/images/blog/ai-telefonist-trainen-kliniek-wat-hij-zegt-2.jpg",
    "/images/blog/ai-telefoniste-zorg.jpg": "/images/blog/ai-telefoniste-zorg-2.jpg",
    "/images/blog/ai-telefoniste-zorg.png": "/images/blog/ai-telefoniste-zorg-2.jpg",
    "/images/blog/annuleringsbeleid-kliniek-duidelijke-afspraken.jpg": "/images/blog/annuleringsbeleid-kliniek-duidelijke-afspraken-2.jpg",
    "/images/blog/avg-gdpr-klinieken-9-punten-2026.jpg": "/images/blog/avg-gdpr-klinieken-9-punten-2026-2.jpg",
    "/images/blog/behandelpagina-kliniek-zonder-medische-claims.jpg": "/images/blog/behandelpagina-kliniek-zonder-medische-claims-2.jpg",
    "/images/blog/beveiliging-privacy-ai.jpg": "/images/blog/beveiliging-privacy-ai-2.jpg",
    "/images/blog/beveiliging-privacy-ai.png": "/images/blog/beveiliging-privacy-ai-2.jpg",
    "/images/blog/btw-cosmetisch-medisch-facturering-kliniek.jpg": "/images/blog/btw-cosmetisch-medisch-facturering-kliniek-2.jpg",
    "/images/blog/chatbot-of-faq-pagina-kliniek-welke-vraag-waar.jpg": "/images/blog/chatbot-of-faq-pagina-kliniek-welke-vraag-waar-2.jpg",
    "/images/blog/chatbot-routing-per-behandelaar-kliniek.jpg": "/images/blog/chatbot-routing-per-behandelaar-kliniek-2.jpg",
    "/images/blog/chatbot-trainen-kliniek-data-4-manieren.jpg": "/images/blog/chatbot-trainen-kliniek-data-4-manieren-2.jpg",
    "/images/blog/clinicminds-migreren-data-export-valkuilen.jpg": "/images/blog/clinicminds-migreren-data-export-valkuilen-2.jpg",
    "/images/blog/cosmetische-behandelingen-mannen-35-plus-doelgroep-specialisme.jpg": "/images/blog/cosmetische-behandelingen-mannen-35-plus-doelgroep-specialisme-2.jpg",
    "/images/blog/cosmetische-kliniek-prijzen-website-patient-conversie.jpg": "/images/blog/cosmetische-kliniek-prijzen-website-patient-conversie-2.jpg",
    "/images/blog/cosmetische-kliniek-vindbaar-google.jpg": "/images/blog/cosmetische-kliniek-vindbaar-google-2.jpg",
    "/images/blog/crm-implementatie-kliniek-5-dagen-roadmap.jpg": "/images/blog/crm-implementatie-kliniek-5-dagen-roadmap-2.jpg",
    "/images/blog/cross-sell-mailflow-kliniek-intake-nazorgpakket.jpg": "/images/blog/cross-sell-mailflow-kliniek-intake-nazorgpakket-2.jpg",
    "/images/blog/declaratie-automatiseren-kliniek-vecozo-koppeling.jpg": "/images/blog/declaratie-automatiseren-kliniek-vecozo-koppeling-2.jpg",
    "/images/blog/digitale-pre-screening-cosmetische-kliniek-intake-vragen.jpg": "/images/blog/digitale-pre-screening-cosmetische-kliniek-intake-vragen-2.jpg",
    "/images/blog/digitale-triage-klinieken-chatbot-grenzen.jpg": "/images/blog/digitale-triage-klinieken-chatbot-grenzen-2.jpg",
    "/images/blog/eerste-consult-kliniek-van-vraag-naar-behandeling.jpg": "/images/blog/eerste-consult-kliniek-van-vraag-naar-behandeling-2.jpg",
    "/images/blog/facebook-ads-kliniek-adverteren-zonder-avg-overtreding.jpg": "/images/blog/facebook-ads-kliniek-adverteren-zonder-avg-overtreding-2.jpg",
    "/images/blog/gbp-fotos-cosmetische-kliniek-privacy-eerst.jpg": "/images/blog/gbp-fotos-cosmetische-kliniek-privacy-eerst-2.jpg",
    "/images/blog/gemiste-telefoontjes-kliniek-opvolgen.jpg": "/images/blog/gemiste-telefoontjes-kliniek-opvolgen-2.jpg",
    "/images/blog/google-bedrijfsprofiel-diensten-kliniek-instellen.jpg": "/images/blog/google-bedrijfsprofiel-diensten-kliniek-instellen-2.jpg",
    "/images/blog/google-posts-kliniek-8-posttypes.jpg": "/images/blog/google-posts-kliniek-8-posttypes-2.jpg",
    "/images/blog/google-qa-kliniek-spoed-parkeren-avg-vragen.jpg": "/images/blog/google-qa-kliniek-spoed-parkeren-avg-vragen-2.jpg",
    "/images/blog/google-reviews-cosmetische-kliniek-meer-patienten.jpg": "/images/blog/google-reviews-cosmetische-kliniek-meer-patienten-2.jpg",
    "/images/blog/google-reviews-kliniek-vertrouwen.jpg": "/images/blog/google-reviews-kliniek-vertrouwen-2.jpg",
    "/images/blog/haartransplantatie-haarverlies-behandeling-kliniek-specialisme.jpg": "/images/blog/haartransplantatie-haarverlies-behandeling-kliniek-specialisme-2.jpg",
    "/images/blog/heractivatie-mailflow-kliniek-patienten-terughalen.jpg": "/images/blog/heractivatie-mailflow-kliniek-patienten-terughalen-2.jpg",
    "/images/blog/instagram-contentkalender-cosmetische-kliniek.jpg": "/images/blog/instagram-contentkalender-cosmetische-kliniek-2.jpg",
    "/images/blog/instagram-reels-cosmetische-kliniek-5-formats.jpg": "/images/blog/instagram-reels-cosmetische-kliniek-5-formats-2.jpg",
    "/images/blog/intramed-mijndiad-evicare-wat-ze-niet-regelen.jpg": "/images/blog/intramed-mijndiad-evicare-wat-ze-niet-regelen-2.jpg",
    "/images/blog/klanttevredenheid-kliniek-patientervaring.jpg": "/images/blog/klanttevredenheid-kliniek-patientervaring-2.jpg",
    "/images/blog/kliniek-automatisering-patientcommunicatie.jpg": "/images/blog/kliniek-automatisering-patientcommunicatie-2.jpg",
    "/images/blog/kliniek-chatbot-consult-aanvragen-buiten-kantoortijd.jpg": "/images/blog/kliniek-chatbot-consult-aanvragen-buiten-kantoortijd-2.jpg",
    "/images/blog/kliniek-chatbot-koppelen-agenda-crm.jpg": "/images/blog/kliniek-chatbot-koppelen-agenda-crm-2.jpg",
    "/images/blog/kliniek-google-reviews-verzamelen-ethisch.jpg": "/images/blog/kliniek-google-reviews-verzamelen-ethisch-2.jpg",
    "/images/blog/kliniek-positionering-niche-of-brede-aanpak.jpg": "/images/blog/kliniek-positionering-niche-of-brede-aanpak-2.jpg",
    "/images/blog/kliniek-prijzen-op-website-wel-of-niet.jpg": "/images/blog/kliniek-prijzen-op-website-wel-of-niet-2.jpg",
    "/images/blog/kliniek-slim-overbooken-no-shows-compenseren.jpg": "/images/blog/kliniek-slim-overbooken-no-shows-compenseren-2.jpg",
    "/images/blog/kliniek-vindbaar-chatgpt-ai-search.jpg": "/images/blog/kliniek-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/kliniek-workflows-consult-tot-review-roi.jpg": "/images/blog/kliniek-workflows-consult-tot-review-roi-2.jpg",
    "/images/blog/laserontharing-groei-segment-kliniek-2026.jpg": "/images/blog/laserontharing-groei-segment-kliniek-2026-2.jpg",
    "/images/blog/leads-opvolgen-kliniek-meer-patienten.jpg": "/images/blog/leads-opvolgen-kliniek-meer-patienten-2.jpg",
    "/images/blog/live-chat-vs-ai-chatbot-kliniek-website.jpg": "/images/blog/live-chat-vs-ai-chatbot-kliniek-website-2.jpg",
    "/images/blog/lokale-fysio-paginas-per-stad.jpg": "/images/blog/lokale-fysio-paginas-per-stad-2.jpg",
    "/images/blog/lokale-klinieken-benchmarken-6-datapunten-30-minuten.jpg": "/images/blog/lokale-klinieken-benchmarken-6-datapunten-30-minuten-2.jpg",
    "/images/blog/lokale-vindbaarheid-kliniek-meer-patienten.jpg": "/images/blog/lokale-vindbaarheid-kliniek-meer-patienten-2.jpg",
    "/images/blog/meertalige-ai-telefonist-kliniek-4-talen.jpg": "/images/blog/meertalige-ai-telefonist-kliniek-4-talen-2.jpg",
    "/images/blog/multi-locatie-crm-klinieken.jpg": "/images/blog/multi-locatie-crm-klinieken-2.jpg",
    "/images/blog/nen-7510-praktijksoftware-leveranciersvragen.jpg": "/images/blog/nen-7510-praktijksoftware-leveranciersvragen-2.jpg",
    "/images/blog/no-show-aanbetaling-kliniek-werkt-en-mag-het.jpg": "/images/blog/no-show-aanbetaling-kliniek-werkt-en-mag-het-2.jpg",
    "/images/blog/no-shows-kliniek-afspraken-minder.jpg": "/images/blog/no-shows-kliniek-afspraken-minder-2.jpg",
    "/images/blog/no-shows-kliniek-reduceren.jpg": "/images/blog/no-shows-kliniek-reduceren-2.jpg",
    "/images/blog/no-shows-verminderen-kliniek.jpg": "/images/blog/no-shows-verminderen-kliniek-2.jpg",
    "/images/blog/no-shows-verminderen-zorg.jpg": "/images/blog/no-shows-verminderen-zorg-2.jpg",
    "/images/blog/no-shows-verminderen-zorg.png": "/images/blog/no-shows-verminderen-zorg-2.jpg",
    "/images/blog/online-afspraken-kliniek-welk-systeem-past-bij-jou.jpg": "/images/blog/online-afspraken-kliniek-welk-systeem-past-bij-jou-2.jpg",
    "/images/blog/patient-opvolging-kliniek-intake-afspraak.jpg": "/images/blog/patient-opvolging-kliniek-intake-afspraak-2.jpg",
    "/images/blog/patientendossier-crm-kliniek-verschil.jpg": "/images/blog/patientendossier-crm-kliniek-verschil-2.jpg",
    "/images/blog/patientreviews-verzamelen-kliniek.jpg": "/images/blog/patientreviews-verzamelen-kliniek-2.jpg",
    "/images/blog/permanente-make-up-pmu-toevoegen-kliniek.jpg": "/images/blog/permanente-make-up-pmu-toevoegen-kliniek-2.jpg",
    "/images/blog/personal-branding-behandelaar-groepspraktijk.jpg": "/images/blog/personal-branding-behandelaar-groepspraktijk-2.jpg",
    "/images/blog/praktijkmanagement-uitbesteden-of-automatiseren-kliniek.jpg": "/images/blog/praktijkmanagement-uitbesteden-of-automatiseren-kliniek-2.jpg",
    "/images/blog/praktijksoftware-fysiotherapie-waar-je-op-let.jpg": "/images/blog/praktijksoftware-fysiotherapie-waar-je-op-let-2.jpg",
    "/images/blog/preventieve-zorg-kliniek-patienten-terugzien.jpg": "/images/blog/preventieve-zorg-kliniek-patienten-terugzien-2.jpg",
    "/images/blog/privacy-pagina-hoger-dan-seo-pagina.jpg": "/images/blog/privacy-pagina-hoger-dan-seo-pagina-2.jpg",
    "/images/blog/review-hardware-kliniek-nfc-qr-poster.jpg": "/images/blog/review-hardware-kliniek-nfc-qr-poster-2.jpg",
    "/images/blog/review-over-wachttijd-kliniek-reactie.jpg": "/images/blog/review-over-wachttijd-kliniek-reactie-2.jpg",
    "/images/blog/review-respons-automatiseren-kliniek.jpg": "/images/blog/review-respons-automatiseren-kliniek-2.jpg",
    "/images/blog/review-strategie-kliniek-vertrouwen.jpg": "/images/blog/review-strategie-kliniek-vertrouwen-2.jpg",
    "/images/blog/review-timing-kliniek-wanneer-vragen.jpg": "/images/blog/review-timing-kliniek-wanneer-vragen-2.jpg",
    "/images/blog/reviews-verzamelen-kliniek-automatisch.jpg": "/images/blog/reviews-verzamelen-kliniek-automatisch-2.jpg",
    "/images/blog/robot-arts-priveeklinieken.jpg": "/images/blog/robot-arts-priveeklinieken-2.jpg",
    "/images/blog/same-day-afspraak-kliniek-agenda-inrichten.jpg": "/images/blog/same-day-afspraak-kliniek-agenda-inrichten-2.jpg",
    "/images/blog/samenwerken-als-kliniek-partnerschappen.png": "/images/blog/samenwerken-als-kliniek-partnerschappen-2.png",
    "/images/blog/seo-kliniek-meer-patienten-google.jpg": "/images/blog/seo-kliniek-meer-patienten-google-2.jpg",
    "/images/blog/skin-booster-peeling-kliniek-specialisme-toevoegen.jpg": "/images/blog/skin-booster-peeling-kliniek-specialisme-toevoegen-2.jpg",
    "/images/blog/spoed-triage-tandartspraktijk-dag-avond.jpg": "/images/blog/spoed-triage-tandartspraktijk-dag-avond-2.jpg",
    "/images/blog/spoedoproepen-tandartspraktijk-dag-avond-scheiden.jpg": "/images/blog/spoedoproepen-tandartspraktijk-dag-avond-scheiden-2.jpg",
    "/images/blog/spoedtarief-fysio-website-wat-mag-en-wat-niet.jpg": "/images/blog/spoedtarief-fysio-website-wat-mag-en-wat-niet-2.jpg",
    "/images/blog/spoedtarief-toeslag-ai-telefonist-kliniek.jpg": "/images/blog/spoedtarief-toeslag-ai-telefonist-kliniek-2.jpg",
    "/images/blog/tandartssoftware-overstappen-rontgen-behouden.jpg": "/images/blog/tandartssoftware-overstappen-rontgen-behouden-2.jpg",
    "/images/blog/tatoeage-verwijdering-laser-kliniek-traject-specialisme.jpg": "/images/blog/tatoeage-verwijdering-laser-kliniek-traject-specialisme-2.jpg",
    "/images/blog/tiktok-voor-klinieken.jpg": "/images/blog/tiktok-voor-klinieken-2.jpg",
    "/images/blog/toestemming-intrekken-fotos-kliniek-verwijderen.jpg": "/images/blog/toestemming-intrekken-fotos-kliniek-verwijderen-2.jpg",
    "/images/blog/voice-ai-call-center-kliniek-hybride-piekdagen.jpg": "/images/blog/voice-ai-call-center-kliniek-hybride-piekdagen-2.jpg",
    "/images/blog/voice-ai-kliniek-avg-privacy-intake.jpg": "/images/blog/voice-ai-kliniek-avg-privacy-intake-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-kliniek-waarom-vm-patienten-kost.jpg": "/images/blog/voice-ai-vs-voicemail-kliniek-waarom-vm-patienten-kost-2.jpg",
    "/images/blog/wachtlijstbeheer-kliniek-minder-no-shows.jpg": "/images/blog/wachtlijstbeheer-kliniek-minder-no-shows-2.jpg",
    "/images/blog/website-inhoud-fysiopraktijk-wat-er-op-hoort.jpg": "/images/blog/website-inhoud-fysiopraktijk-wat-er-op-hoort-2.jpg",
    "/images/blog/whatsapp-chatbot-cosmetische-kliniek-discreet.jpg": "/images/blog/whatsapp-chatbot-cosmetische-kliniek-discreet-2.jpg",
    "/images/blog/whatsapp-chatbot-tandartspraktijk.jpg": "/images/blog/whatsapp-chatbot-tandartspraktijk-2.jpg",
    "/images/blog/whatsapp-kliniek-patientcommunicatie.jpg": "/images/blog/whatsapp-kliniek-patientcommunicatie-2.jpg",
    "/images/blog/zorgkaart-reviews-automatiseren.jpg": "/images/blog/zorgkaart-reviews-automatiseren-2.jpg",
    "/images/blog/zorgkaart-reviews-automatiseren.png": "/images/blog/zorgkaart-reviews-automatiseren-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
