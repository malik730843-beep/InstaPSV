import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from '@/components/seo/ToolGuidePage.module.css';

export const metadata: Metadata = {
    title: 'Editorial Policy & Research Standards',
    description: 'How InstaPSV Editorial researches, tests, and maintains public Instagram analytics guides, creator workflows, and product documentation.',
    alternates: { canonical: '/editorial-policy' },
};

export default function EditorialPolicy() {
    return (
        <>
            <Header alwaysDark />
            <main className={styles.main} lang="en">
                <header className={styles.header}>
                    <h1>Editorial Policy &amp; Research Standards</h1>
                    <p>
                        InstaPSV Editorial publishes educational guides on public Instagram profile research, creator strategy, analytics, and transparent tool usage.
                    </p>
                </header>

                <section className={styles.section}>
                    <h2>1. Editorial Mission &amp; Reader Value</h2>
                    <p>
                        Every guide published on InstaPSV is designed to help creators, social media managers, small businesses, and marketers make informed decisions using verifiable public data. Rather than recycling generic social media clichés, our guides focus on repeatable research frameworks, transparent metric formulas, and realistic creator workflows.
                    </p>
                    <p>
                        We separate educational instruction from product promotion. Readers should gain practical value from our articles regardless of whether they ever purchase a paid plan or run a profile search.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Evidence, Examples &amp; Calculations</h2>
                    <p>
                        When our guides include engagement rate formulas, sponsored content pricing scenarios, or weekly scheduling templates, we label fictional scenarios explicitly as worked examples. Worked examples illustrate how to structure calculations and project briefs; they are never presented as customer case studies or universal market guarantees.
                    </p>
                    <p>
                        We emphasize distinguishing direct observations from interpretation. A public follower count or small sample of posts cannot prove sales, audience demographics, or future reach. Our worksheets encourage readers to document original post links, observation dates, and verified metrics from their own account insights.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>3. Product Transparency &amp; Accuracy</h2>
                    <p>
                        Product documentation and tool guides are checked directly against the live InstaPSV implementation. We clearly explain supported account types (public Instagram Business and Creator accounts), credit usage, 24-hour caching behavior, plan differences, and platform coverage boundaries.
                    </p>
                    <p>
                        We do not publish inflated performance percentages, unverifiable anonymity claims, or promises of access to private content. InstaPSV operates strictly on publicly accessible data and respects platform boundaries and creator rights.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>4. Review Cycle &amp; Corrections</h2>
                    <p>
                        Platform algorithms, search ranking signals, and Instagram interface rules evolve continuously. Our editorial team reviews published guides periodically to ensure formatting guidance, aspect ratios, disclosure standards, and account-type comparisons remain accurate for 2026.
                    </p>
                    <p>
                        Substantive revisions display an updated revision date. Minor copy edits do not change the publication date, and existing article URLs are preserved to avoid broken bookmarks or citations.
                    </p>
                    <p>
                        If you spot an outdated platform rule, a factual inaccuracy, or a discrepancy between a guide and the tool interface, please report it via our <Link href="/contact">Contact page</Link> with the article URL and details so our team can investigate and update the page promptly.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>5. Rights, Attribution &amp; Independence</h2>
                    <p>
                        Publicly visible posts, Reels, and profile media remain the intellectual property of their respective creators and rights holders. Viewing or saving public references for research does not grant redistribution or commercial reuse rights.
                    </p>
                    <p>
                        InstaPSV is an independent software utility and educational publication. It is not affiliated with, sponsored by, or endorsed by Instagram or Meta Platforms, Inc.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>Explore Core Editorial Guides</h2>
                    <ul>
                        <li><Link href="/public-instagram-profile-analysis-tutorial">How to Analyze Any Public Instagram Profile</Link></li>
                        <li><Link href="/instagram-engagement-rate-guide">Instagram Engagement Rate Formulas &amp; Benchmarks</Link></li>
                        <li><Link href="/instagram-algorithm-explained-2026">How the Instagram Algorithm Works in 2026</Link></li>
                        <li><Link href="/instagram-seo-ranking-factors">Instagram SEO Guide: In-App Search &amp; Explore</Link></li>
                    </ul>
                </section>
            </main>
            <Footer />
        </>
    );
}
