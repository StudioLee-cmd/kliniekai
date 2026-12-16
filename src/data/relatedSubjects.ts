// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/kliniekai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; label?: string; clusters?: string[]; articles?: string[]; offered?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "voice-ai": {
            "clusters": [
                "voice-ai"
            ],
            "articles": [
                "ai-telefoniste-zorg"
            ]
        },
        "vindbaarheid": {
            "clusters": [
                "vindbaarheid"
            ],
            "articles": [
                "privacy-pagina-hoger-dan-seo-pagina"
            ]
        },
        "website": {
            "clusters": [
                "website"
            ],
            "articles": [
                "spoedtarief-fysio-website-wat-mag-en-wat-niet"
            ]
        }
    },
    "noCard": [],
    "apart": {}
};
