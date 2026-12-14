import Link from "next/link";
export default function NotFound() {
  return (<section className="page-head"><h1>Property not found</h1><p><Link href="/">Back to search</Link></p></section>);
}
