import { pageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/utils";
import Image from "next/image";
import { DonationButton } from "@/components/DonationButton";
import { CinematicVideo } from "@/components/CinematicVideo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";


export const metadata = pageMetadata("Our Mission | Rosewill Loving Arms Covenant House", "Explore Rosewill Loving Arms’ mission of supportive housing, advocacy and resources for people recovering from sexual trauma.", "/mission/");

export default function MissionPage() {
  return <>
    <SiteHeader />
    <main className="mission-page">
      <section className="mission-hero mission-hero-media">
        <CinematicVideo priority src={assetPath("/media/mission.mp4")} poster={assetPath("/media/mission-poster.webp")} alt="A safe, welcoming bedroom" />
        <div className="mission-hero-shade" />
        <div className="shell">
          <p className="eyebrow">Rosewill Loving Arms Covenant House</p>
          <h1>Our <em>Mission</em></h1>
          <p className="mission-lead">We provide safe housing and support for youth survivors of sexual trauma as they heal and move toward stability.</p>
        </div>
      </section>
      <section className="mission-statement">
        <div className="shell">
          <div className="mission-statement-intro">
            <p className="eyebrow">Mission Statement</p>
            <h2>Bridging the gap between <em>crisis and stability.</em></h2>
          </div>
          <div className="mission-statement-layout">
            <div className="mission-image-wrap">
              <Image src={assetPath("/images/mission-blocks.jpg")} alt="Wooden blocks spelling mission" fill sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
            <div className="mission-statement-copy">
            <p>Rosewill Loving Arms Covenant House (RLACH) bridges the gap between crisis and stability by offering emergency and transitional supportive housing, advocacy, and life-skills resources tailored to the unique needs of individuals recovering from sexual trauma.</p>
            <DonationButton>Support Rosewill</DonationButton>
            </div>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
