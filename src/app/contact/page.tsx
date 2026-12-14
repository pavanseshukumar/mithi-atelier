import type { Metadata } from "next";
import { brand, settings } from "@/content/site";
import { Reveals } from "@/components/motion/Reveals";
import { sitePicture } from "@/lib/server/pictures";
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
  if (settings.whatsapp) list.push({ label: "WhatsApp", value: settings.whatsapp.replace(/^91/, "+91 "), href: `https://wa.me/${settings.whatsapp}` });
  if (settings.instagram) list.push({ label: "Instagram", value: settings.instagram.replace(/^https?:\/\/(www\.)?/, ""), href: settings.instagram });
  return list;
}

/** Opens a chat with the atelier, with a first line the visitor can edit before sending. */
const whatsappChat =
  settings.whatsapp &&
  `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hello ${brand.name}, I would like to talk about designing my home.`)}`;

export default async function ContactPage() {
  const header = await sitePicture("contact-header");
  const details = contactDetails();
  return (
    <Reveals>
      <PageHeader
        title={
          <>
            Let&apos;s Create <br className="hidden sm:block" />
            Something <em>Meaningful.</em>
          </>
        }
        intro="Whether you are planning a new home, reimagining an existing space or simply exploring possibilities, we would love to hear your story."
        arch={header}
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

            {details.length > 0 && (
              <div data-r className="mt-16 border-t border-espresso/15 pt-8">
                <h2 className="serif text-h3">{brand.name}</h2>
                <p className="serif mt-2 text-taupe italic">{brand.tagline}</p>
                <dl className="mt-6">
                  {details.map((d) => (
                    <div key={d.label} className="py-2 sm:grid sm:grid-cols-[7rem_1fr]">
                      <dt className="label pt-1 text-taupe">{d.label}</dt>
                      <dd>
                        <a href={d.href} className="text-link" {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          {d.value}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
                {whatsappChat && (
                  <a href={whatsappChat} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-6">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Chat on WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            <div data-r className="mt-12 border-t border-espresso/15 pt-8">
              <p className="label text-taupe">Where we work</p>
              <p className="mt-4 max-w-[46ch] text-espresso/90">{settings.locationsStatement}</p>
            </div>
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
