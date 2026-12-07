import { services, studio } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/**
 * Statement, table pushed right. The heading spans the width; the list sits in
 * columns 8–12, grouped by space alone; one photograph holds the left.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="frame scroll-mt-20 pb-32 lg:pb-48">
      <h2 id="services-title" data-r className="text-head leading-[0.98]">
        <span className="block lg:pl-[3vw]">{services.heading[0]}</span>
        <span className="block">{services.heading[1]}</span>
      </h2>

      <div className="grid-12 mt-16 lg:mt-24">
        <div className="order-2 col-span-12 mt-14 ml-auto w-[60%] lg:order-none lg:col-span-4 lg:mt-0 lg:ml-0 lg:w-auto lg:self-end">
          <div className="lg:w-[22vw]">
            <Photo picture={services.picture} ratio="4 / 5" sizes="(min-width: 768px) 22vw, 60vw" />
          </div>
        </div>

        <p className="hidden pt-1 text-small text-muted lg:col-start-7 lg:block">{services.label}</p>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          {services.groups.map((group, g) => (
            <ul key={g} className={g > 0 ? "mt-11" : ""}>
              {group.map((row, r) => {
                const href = `mailto:${studio.email}?subject=${encodeURIComponent(`Enquiry: ${row.name}`)}`;
                return (
                  <li key={row.name} data-r className={r > 0 ? "mt-[26px]" : ""}>
                    <a href={href} className="group grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-4 text-body">
                      <span className="text-small text-muted">{r === 0 ? row.kind : ""}</span>
                      <span className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1">
                        {row.name}
                      </span>
                      <span className="text-small text-muted transition-colors duration-200 group-hover:text-ink">
                        Ask <span aria-hidden>→</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
