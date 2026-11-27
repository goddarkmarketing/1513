import Link from "next/link";

/** Static host: HTML redirect so Apache/Plesk is not a blank JS shell. */
export default function RootPage() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const home = `${base}/th/`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${home}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(home)});`,
        }}
      />
      <p className="p-10 text-center text-sm">
        <Link href="/th/" className="underline">
          phuketlinkstaxi-tour — เข้าสู่เว็บไซต์
        </Link>
      </p>
    </>
  );
}
