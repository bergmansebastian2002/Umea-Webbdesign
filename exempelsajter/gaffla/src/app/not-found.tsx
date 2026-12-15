import Link from "next/link";

export default function SidanFinnsInte() {
  return (
    <section className="mx-auto max-w-[90rem] px-5 py-28 sm:px-8">
      <h1 className="rubrik text-[clamp(3rem,8vw,6.5rem)]">Sidan finns inte</h1>
      <p className="mt-6 max-w-[40ch] text-lg text-gra">Länken kan vara gammal. Menyn och buffén hittar du här:</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/meny" className="inline-flex min-h-12 items-center rounded-full bg-kobolt px-6 font-bold text-white">
          Till menyn
        </Link>
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-dimma px-6 font-bold">
          Till startsidan
        </Link>
      </div>
    </section>
  );
}
