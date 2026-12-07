import { contact, studio } from "@/content/site";
import { Photo } from "@/components/ui/Photo";

/** Sentence, portrait, two links. One closing row hanging from a shared top line. */
export function Contact() {
  return (
    <section aria-labelledby="contact-title" className="frame pt-24 pb-28 md:pt-32 md:pb-32">
      <div className="grid-12 items-start gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="contact-title" className="sr-only">
            Contact
          </h2>
          <p data-r className="font-display text-lead leading-[1.2]">
            {contact.sentence}
          </p>
        </div>

        <div className="col-span-12 flex items-start gap-6 lg:contents">
          <div className="w-24 shrink-0 lg:col-span-2 lg:col-start-8 lg:w-[160px]">
            <Photo picture={contact.picture} ratio="1 / 1" sizes="160px" />
          </div>
          <div data-r className="lg:col-span-3 lg:col-start-10">
            <p className="text-body font-semibold">{contact.question}</p>
            <ul className="mt-5 space-y-2 text-body">
              <li>
                <a href={`mailto:${studio.email}`} className="link break-all">
                  {studio.email}
                </a>
              </li>
              <li>
                <a href={studio.instagram.href} className="link" target="_blank" rel="noreferrer">
                  {studio.instagram.label}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p data-r className="col-span-12 text-small text-muted lg:col-span-3 lg:col-start-10 lg:-mt-6">
          {studio.city}. {studio.replyTime}
        </p>
      </div>
    </section>
  );
}
