import { CloudOff, PackageOpen, PiggyBank, ThermometerSun } from 'lucide-react';

const PAINS = [
  {
    icon: ThermometerSun,
    title: 'Major spoilage',
    body: 'Vaccines, medicines, dairy and food lose quality across every unmonored handoff in the cold chain — losses run into billions annually.',
  },
  {
    icon: PiggyBank,
    title: 'High IoT barrier',
    body: 'Existing monitoring suites cost thousands per logger plus subscription fees. Small businesses and rural clinics simply cannot afford them.',
  },
  {
    icon: PackageOpen,
    title: 'No tamper alerts',
    body: 'Current solutions watch temperature but ignore the box itself — pilferage and swapped contents go completely undetected.',
  },
  {
    icon: CloudOff,
    title: 'Cloud dependency',
    body: 'Most loggers turn into bricks without connectivity. Rural transport routes with poor signal get zero protection.',
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="micro-label text-accent mb-4 reveal">The problem · Cold-chain failures</p>
        <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl reveal">
          Sensitive cargo travels blind — and pays for it.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed reveal">
          Temperature-sensitive products frequently lose quality during transport and storage. When monitoring fails,
          the consequences are spoiled stock, financial loss and real safety hazards for end users.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
          {PAINS.map((p) => (
            <article key={p.title} className="group rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-secondary text-secondary-foreground mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <p.icon size={20} strokeWidth={1.9} aria-hidden />
              </span>
              <h3 className="font-semibold text-lg text-foreground">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
