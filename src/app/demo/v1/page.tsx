import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Demo Version 1 | Rosewill Loving Arms", "A demonstration page for Rosewill Loving Arms.", "/demo/v1/", true);

export default function DemoV1Page() {
  return <main><h1>Rosewill demo v1</h1></main>;
}
