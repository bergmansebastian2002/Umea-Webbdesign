import Ekg from "@/components/Ekg";
import { Lank as Link, T } from "@/components/Sprak";

export default function HittadesInte() {
  return (
    <section className="monitor-hero">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-bold">
          <T sv="Ingen puls här" en="No pulse here" />
        </h1>
        <p className="mt-6 max-w-xl text-xl text-grafit">
          <T
            sv="Sidan du letar efter finns inte, eller har flyttat när vi gjorde om hemsidan."
            en="The page you are looking for does not exist, or it moved when we rebuilt the website."
          />
        </p>
        {/* En platt linje, utan slag. */}
        <Ekg slag={[]} hojd={48} direkt className="mt-12 max-w-3xl" />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="knapp knapp-primar">
            <T sv="Till startsidan" en="Go to the home page" />
          </Link>
          <Link href="/utbildningar" className="knapp knapp-sekundar">
            <T sv="Se utbildningarna" en="See the courses" />
          </Link>
        </div>
      </div>
    </section>
  );
}
