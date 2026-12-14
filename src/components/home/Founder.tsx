import { home } from "@/content/home";
import { brand } from "@/content/site";
import { getSitePictures } from "@/lib/server/pictures";
import { Button } from "@/components/ui/Button";
import { PortraitSlot } from "@/components/ui/PortraitSlot";

export async function Founder() {
  const { founder } = home;
  const portrait = (await getSitePictures()).founder;
  return (
    <section aria-labelledby="founder-title" className="frame py-28 md:py-44">
      <div className="grid-12 items-center gap-y-14">
        <div className="col-span-12 sm:col-span-7 lg:col-span-5">
          <PortraitSlot portrait={portrait} />
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <h2 id="founder-title" data-r className="text-h2">
            {founder.heading}
          </h2>
          <p data-r className="mt-8 serif text-lead">
            {brand.founder.name}
          </p>
          <p data-r className="label mt-2 text-taupe">
            {brand.founder.title}
          </p>
          <div className="mt-8 space-y-5">
            {founder.paragraphs.map((p, i) => (
              <p key={i} data-r className={i === founder.paragraphs.length - 1 ? "serif text-lead italic" : ""}>
                {p}
              </p>
            ))}
          </div>
          <div data-r className="mt-10">
            <Button href={founder.cta.href} variant="line">
              {founder.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
