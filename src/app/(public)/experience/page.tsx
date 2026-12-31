import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Database,
  FileText,
  Mail,
  Workflow,
} from "lucide-react";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Deneyim",
  description:
    "Mehmet Anıl’ın Teknikaplast’taki BT Sorumlusu görevi, C# ve Power Automate ile süreç otomasyonu, SQL Server ve ERP deneyimi.",
};

const latest = experiences[0];
const internshipCount = experiences.filter((item) => item.type === "intern").length;

const engineeringFocus = [
  {
    icon: Workflow,
    label: "Süreç otomasyonu",
    value: "C# ve Power Automate",
  },
  {
    icon: Database,
    label: "SQL Server",
    value: "Raporlama ve optimizasyon",
  },
  {
    icon: BriefcaseBusiness,
    label: "Kurumsal sistemler",
    value: "ERP ve uygulama desteği",
  },
];

const careerPath = [
  "Fabrika uygulamaları",
  "İş akışları ve raporlama",
  "Yapay zekâ destekli uygulamalar",
  "ERP ve SQL Server",
  "BT yönetimi ve otomasyon",
];

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-24">
      <section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] lg:items-start">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                Kariyer & Mühendislik
              </p>
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-[-0.035em] md:text-6xl">
              Uygulama desteğinden süreç otomasyonuna
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              Teknikaplast’ta BT Sorumlusu olarak C# ve Power Automate ile
              şirket içi iş akışlarını otomatikleştiriyorum. SQL Server’da
              raporlar geliştiriyor ve yavaş çalışan sorguları iyileştiriyorum.
              Daha önce Uzser Teknoloji’de kurumsal ERP sistemlerine destek verdim.
            </p>
          </div>

          <aside className="overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.075] via-card to-card shadow-[0_24px_70px_-48px_hsl(var(--primary)/0.65)]">
            <div className="border-b border-border/50 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BriefcaseBusiness size={19} />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-primary">
                    KARİYER ÖZETİ
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    İş deneyimi ve stajlar
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="rounded-xl border border-border/50 bg-background/50 p-4">
                <p className="font-mono text-2xl font-semibold tracking-tight">
                  2023 – Bugün
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  İlk stajımdan bugüne
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/50 pt-4">
                  <div>
                    <p className="text-xl font-semibold text-primary">
                      {experiences.length}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      Çalışılan kurum
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium leading-5">
                      {experiences.length - internshipCount} iş · {internshipCount} staj
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      Deneyim yapısı
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-border/50 bg-background/50 p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-primary">
                  Güncel görev
                </p>
                <p className="mt-2 text-sm font-medium">
                  {latest.company} · {latest.role}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  {latest.period}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {latest.stack?.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-md border border-border/50 bg-secondary/70 px-2.5 py-1 font-mono text-[9px] text-muted-foreground"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#profesyonel-deneyim"
              className="group flex items-center justify-between border-t border-border/50 px-5 py-4 text-xs text-muted-foreground transition-colors hover:bg-primary/[0.045] hover:text-primary"
            >
              Zaman çizelgesini incele
              <ArrowRight
                size={13}
                className="rotate-90 transition-transform group-hover:translate-y-0.5"
              />
            </a>
          </aside>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {engineeringFocus.map((item) => (
            <div
              key={item.value}
              className="group rounded-xl border border-border/60 bg-card/75 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_16px_40px_-28px_hsl(var(--primary)/0.45)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <item.icon size={17} />
                </span>
                <div>
                  <p className="text-[11px] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium">{item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="profesyonel-deneyim"
        className="mt-24 scroll-mt-28 border-t border-border/50 pt-14 md:mt-28"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Profesyonel Deneyim
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Görevlerim ve sorumluluklarım
            </h2>
          </div>
        </div>

        <div className="relative">
          <div className="absolute bottom-8 left-[7px] top-2 w-px bg-gradient-to-b from-primary via-primary/35 to-border md:left-[169px]" />

          <div className="space-y-10">
            {experiences.map((experience, index) => {
              const isPrimary = index === 0;
              const typeLabel = experience.type === "intern" ? "Staj" : "Tam zamanlı";

              return (
                <article key={experience.company} className="relative">
                  <div className="absolute left-0 top-7 z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-primary/50 bg-background md:left-[162px]">
                    <span
                      className={cn(
                        "block rounded-full bg-primary",
                        isPrimary ? "h-[7px] w-[7px]" : "h-1.5 w-1.5",
                      )}
                    />
                  </div>

                  <div className="absolute left-0 top-6 hidden w-[145px] text-right md:block">
                    <p className="text-balance font-mono text-xs leading-5 text-muted-foreground">
                      {experience.period}
                    </p>
                    {experience.type && (
                      <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-primary">
                        {typeLabel}
                      </p>
                    )}
                  </div>

                  <div className="ml-10 md:ml-[205px]">
                    <div
                      className={cn(
                        "overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_22px_55px_-38px_hsl(var(--primary)/0.55)]",
                        isPrimary
                          ? "border-primary/25 bg-gradient-to-br from-primary/[0.055] via-card to-card"
                          : "border-border/60",
                      )}
                    >
                      <div className="p-5 sm:p-7">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="text-lg font-semibold tracking-tight md:text-xl">
                                {experience.company}
                              </h3>
                              {isPrimary ? (
                                <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-primary">
                                  Güncel görev
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-1.5 text-sm font-medium">
                              {experience.role}
                            </p>
                            {experience.positioning ? (
                              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
                                {experience.positioning}
                              </p>
                            ) : null}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 md:hidden">
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {experience.period}
                            </span>
                            {experience.type && (
                              <span className="rounded-full bg-primary/10 px-2 py-1 text-[9px] uppercase tracking-wider text-primary">
                                {typeLabel}
                              </span>
                            )}
                          </div>
                        </div>

                        {experience.summary ? (
                          <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
                            {experience.summary}
                          </p>
                        ) : null}

                        {experience.focusAreas?.length ? (
                          <div
                            className={cn(
                              "mt-7 grid gap-3",
                              experience.focusAreas.length >= 3
                                ? "lg:grid-cols-3"
                                : "sm:grid-cols-2",
                            )}
                          >
                            {experience.focusAreas.map((area, areaIndex) => (
                              <div
                                key={area.title}
                                className="rounded-lg border border-border/50 bg-background/45 p-4"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] text-primary">
                                    {String(areaIndex + 1).padStart(2, "0")}
                                  </span>
                                  <h4 className="text-xs font-medium">
                                    {area.title}
                                  </h4>
                                </div>
                                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                                  {area.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        {experience.stack?.length ? (
                          <div className="mt-6 flex flex-wrap gap-1.5">
                            {experience.stack.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md border border-border/50 bg-secondary/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-24 border-y border-border/50 py-12">
        <div className="flex items-center gap-3">
          <Code2 size={18} className="text-primary" />
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Kariyer gelişimi
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2 md:gap-3">
          {careerPath.map((step, index) => (
            <div key={step} className="flex items-center gap-2 md:gap-3">
              <span
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs",
                  index === careerPath.length - 1
                    ? "border-primary/30 bg-primary/10 text-primary"
                    : "border-border/60 bg-card text-muted-foreground",
                )}
              >
                {step}
              </span>
              {index < careerPath.length - 1 ? (
                <ArrowRight size={13} className="text-muted-foreground/45" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 overflow-hidden rounded-2xl border border-border/60 bg-card p-7 md:p-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
              Sonraki adım
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Deneyimimi çalışan ürünlere nasıl dönüştürdüğümü inceleyin.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Ürün geliştirme yaklaşımımı projelerimde görebilir veya uygun bir
              rol ve iş birliği için benimle iletişime geçebilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:opacity-90"
            >
              Projeleri gör <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/35 hover:text-primary"
            >
              <Mail size={15} /> İletişime geç
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/50 pt-5">
          <span className="text-xs text-muted-foreground">CV’yi görüntüle:</span>
          <a
            href="/resume/tr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-foreground transition-colors hover:text-primary"
          >
            <FileText size={13} /> Türkçe CV
          </a>
          <a
            href="/resume/en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-foreground transition-colors hover:text-primary"
          >
            <FileText size={13} /> English CV
          </a>
        </div>
      </section>
    </div>
  );
}
