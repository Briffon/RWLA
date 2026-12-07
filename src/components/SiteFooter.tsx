import { assetPath } from "@/lib/utils";
import Link from "next/link";
import { DonationButton } from "@/components/DonationButton";

export function SiteFooter() {
  return <footer><div className="shell footer-top"><div><Link className="brand footer-brand" href="/"><img src={assetPath("/logos/rosewill-logo-enhanced.png")} alt="Rosewill Loving Arms Covenant House" /></Link><p>Rosewill Loving Arms Covenant House</p></div><div className="footer-links"><DonationButton className="footer-donate">Donate via Cash App</DonationButton></div></div><div className="shell footer-bottom">© 2026 Rosewill Loving Arms Covenant House.</div></footer>;
}
