import { assetPath } from "@/lib/utils";
import Link from "next/link";
import { DonationButton } from "@/components/DonationButton";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav">
        <Link className="brand" href="/" aria-label="Rosewill Loving Arms home">
          <img className="nav-logo" src={assetPath("/logos/rosewill-logo-enhanced.png")} alt="Rosewill Loving Arms Covenant House" />
        </Link>
        <div className="nav-actions">
          <nav className="links primary-links" aria-label="Primary navigation">
            <Link href="/">Home</Link>
            <Link href="/mission">Mission</Link>
          </nav>
          <DonationButton className="button small donation-nav-button">Donate</DonationButton>
        </div>
      </div>
    </header>
  );
}
