import { pageMetadata } from "@/lib/seo";
import { ContactExperience } from "@/components/ContactExperience";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";


export const metadata = pageMetadata("Contact Rosewill Loving Arms Covenant House", "Connect with Rosewill Loving Arms about its mission, volunteering, partnerships or ways to support survivor care.", "/contact/");

export default function ContactPage() {
  return <><SiteHeader /><ContactExperience /><SiteFooter /></>;
}
