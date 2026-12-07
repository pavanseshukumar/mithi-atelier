import type { Metadata } from "next";
import { settings } from "@/content/site";
import { Reveals } from "@/components/motion/Reveals";
import { images } from "@/content/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with S.V. MITHI ATELIER about designing your home — personalised interior design across India.",
  alternates: { canonical: "/contact" },
};

/** Only the details the owner has configured are listed; nothing else is shown. */
function contactDetails() {
  const list: { label: string; value: string; href: string }[] = [];
  if (settings.email) list.push({ label: "Email", value: settings.email, href: `mailto:${settings.email}` });
  if (settings.phone) list.push({ label: "Phone", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` });
  if (settings.whatsapp) list.push({ label: "WhatsApp", value: `+${settings.whatsapp}`, href: `https://wa.me/${settings.whatsapp}` });
  if (settings.instagram) list.push({ label: "Instagram", value: settings.instagram.replace(/^https?:\/\/(www\.)?/, ""), href: settings.instagram });
  return list;
}

export default function ContactPage() {
  const details = contactDetails();
  return (
    <Reveals>
      <PageHeader
        label="Contact"
        title={
          <>
            Let&apos;s Create <br className="hidden sm:block" />
            Something <em>Meaningful.</em>
          </>
        }
        intro="Whether you are planning a new home, reimagining an existing space or simply exploring possibilities, we would love to hear your story."
        arch={images.windowIronwork}
        size="compact"
      />

      <section aria-label="Get in touch" className="frame pb-28 md:pb-40">
        <div className="grid-12 gap-y-20">
          <div className="col-span-12 lg:col-span-5">
            <h2 data-r className="text-h3">
              A detailed brief
            </h2>
            <p data-r className="mt-5 max-w-[44ch]">
              The best way to begin. Six short steps about your home, your requirements, your budget and your timeline, with room to
              attach floor plans and inspiration.
            </p>
            <div data-r className="mt-8">
              <Button href="/start-your-project">Start Your Project</Button>
            </div>

            <div data-r className="mt-16 border-t border-espresso/15 pt-8">
              <p className="label text-taupe">Where we work</p>
              <p className="mt-4 max-w-[46ch] text-espresso/90">{settings.locationsStatement}</p>
            </div>

            {details.length > 0 && (
              <dl data-r className="mt-12 border-t border-espresso/15 pt-8">
                {details.map((d) => (
                  <div key={d.label} className="grid grid-cols-[7rem_1fr] py-2">
                    <dt className="label pt-1 text-taupe">{d.label}</dt>
                    <dd>
                      <a href={d.href} className="u-link" {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {d.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div data-r className="bg-white/70 p-6 sm:p-10 md:p-12">
              <h2 className="text-h3">Or send a short note</h2>
              <p className="mt-3 mb-10 text-small text-taupe">For a quick question. We reply by email.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white/50">
        <Faq />
      </div>
    </Reveals>
  );
}
