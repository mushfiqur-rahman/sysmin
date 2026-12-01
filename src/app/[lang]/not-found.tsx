import Link from "next/link";
import en from "@/content/en";
import ar from "@/content/ar";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto grid min-h-dvh max-w-xl place-content-center gap-8 px-4 text-center">
      {[en, ar].map((d, i) => (
        <div key={i} lang={i === 0 ? "en-US" : "ar-SA"} dir={i === 0 ? "ltr" : "rtl"}>
          {i === 0 ? <h1 className="text-3xl font-bold">{d.notFound.title}</h1> : <p className="text-3xl font-bold">{d.notFound.title}</p>}
          <p className="mt-2 text-muted">{d.notFound.body}</p>
          <Link href={i === 0 ? "/en" : "/ar"} className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">
            {d.notFound.home}
          </Link>
        </div>
      ))}
    </main>
  );
}
