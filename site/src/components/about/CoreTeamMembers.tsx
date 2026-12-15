import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { coreTeam } from "@/lib/coreTeam";

export default function CoreTeamMembers({ locale }: { locale: "zh" | "en" }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
      {coreTeam.map((member) => {
        const copy = member[locale];
        return (
          <article key={member.id} id={member.id} className="min-w-0 scroll-mt-28 rounded-2xl bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center gap-6">
              <Image src={member.image} alt={copy.name} width={96} height={96} sizes="96px" className="h-24 w-24 shrink-0 rounded-full object-cover object-[center_20%]" />
              <div className="min-w-0">
                <h3 className="break-words text-xl font-bold leading-snug text-gray-900">{copy.name}</h3>
                <p className="text-base font-medium leading-relaxed text-primary">{copy.role}</p>
                <p className="text-sm text-gray-500">{copy.focus}</p>
              </div>
            </div>
            <div>
              <div className="mt-5 space-y-4 text-base leading-8 text-gray-600">
                {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {member.href && (
                <Link href={member.href} locale={member.id === "bingzhou-li" ? "zh" : locale} className="mt-5 inline-block text-base font-medium leading-relaxed text-primary underline underline-offset-4 hover:text-blue-600">
                  {copy.linkLabel}
                </Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
