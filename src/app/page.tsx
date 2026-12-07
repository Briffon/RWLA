import { pageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/utils";
import { CinematicVideo } from "@/components/CinematicVideo";
import { DonationButton } from "@/components/DonationButton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const strengths = [
  ["01", "Therapeutic transitional housing", "A safe-haven home setting where young women can focus on recovery and their future."],
  ["02", "Trauma-focused care", "Trauma Focused Cognitive Behavioral Therapy (TF-CBT) and individualized care designed around each girl's needs."],
  ["03", "On-site support", "Most services are provided at the home, reducing the need for girls to be exposed to the public while receiving care."],
];


export const metadata = pageMetadata("Rosewill Loving Arms Covenant House | Survivor Support", "Learn about Rosewill Loving Arms Covenant House and its mission to support youth survivors of sexual trauma with safe housing and care.", "/");

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="home" className="cinematic-home">
        <section className="cinematic-hero">
          <CinematicVideo priority src={assetPath("/media/hero-women-walking.mp4")} mobileSrc={assetPath("/media/hero-women-walking-mobile.mp4")} poster={assetPath("/media/hero-women-walking-poster.webp")} alt="Women walking together outdoors" />
          <div className="cinematic-hero-shade" />
          <div className="shell cinematic-hero-content"><p className="eyebrow">Vision Statement · Rosewill Loving Arms Covenant House</p><h1>A Place for Healing. <em>A Future of Hope.</em></h1><p>Rosewill Loving Arms Covenant House (RLACH) shall provide Safety, healing, and a secure home for every Female youth survivor of sexual trauma.</p><div className="actions cinematic-actions"><DonationButton>Donate via Cash App</DonationButton><a className="button hero-secondary" href="#mission">Our Mission</a></div></div>
        </section>
        <section className="editorial-mission" id="mission"><div className="shell editorial-mission-grid"><p className="eyebrow">Mission Statement</p><div><h2>Bridging the gap between <em>crisis and stability.</em></h2><p>We provide safe housing and support for youth survivors of sexual trauma as they heal and move toward stability.</p><a className="text-link" href="#services">Our approach</a></div></div></section>
        <section className="healing-feature"><div className="healing-media-wrap"><CinematicVideo src={assetPath("/media/healing-hillside.mp4")} mobileSrc={assetPath("/media/healing-hillside-mobile.mp4")} poster={assetPath("/media/healing-hillside-poster.webp")} alt="Women holding hands outdoors" /></div><div className="healing-copy"><p className="eyebrow">A path forward</p><h2>Healing is the beginning. <em>Empowerment is the journey.</em></h2><p>Rosewill is designed as a transitional home for females who have experienced sexual abuse, sexual assault, or sexual exploitation. Here, each young woman can focus on her recovery and future.</p><a className="text-link" href="#journey">How care begins &rarr;</a></div></section>
        <section className="what-we-do" id="services"><div className="shell"><div className="section-intro"><p className="eyebrow">What we do</p><h2>Care that centers <em>her healing.</em></h2><p>Every service is designed to help young women feel safe, understood, and supported in the next stage of their lives.</p></div><div className="care-list">{strengths.map(([number, title, text]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
        <section className="sisterhood-feature" id="journey"><div className="shell sisterhood-grid"><div className="sisterhood-copy"><p className="eyebrow">Connection matters</p><h2>Stronger <em>together.</em></h2><p>Thoughtful support begins with an evaluation and a care plan shaped around each girl&apos;s needs, because no two healing journeys are exactly alike.</p><a className="text-link" href="#give">Support this work</a></div><div className="sisterhood-media-wrap"><CinematicVideo src={assetPath("/media/sisterhood-embrace.mp4")} poster={assetPath("/media/sisterhood-embrace-poster.webp")} alt="Women embracing in support" /></div></div></section>
        <section className="shell" id="give"><div className="cinematic-donate"><p className="eyebrow">Support Rosewill</p><h2>Your support can help create a <em>brighter tomorrow.</em></h2><p>Your gift helps Rosewill provide a secure home, advocacy, and life-skills resources for young survivors on their healing journey.</p><div className="actions"><DonationButton>Donate via Cash App</DonationButton></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
