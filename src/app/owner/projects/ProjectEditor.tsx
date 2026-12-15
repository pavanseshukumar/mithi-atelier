"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { GalleryEditor, moved, RowButtons } from "@/components/owner/GalleryEditor";
import { PictureEditor } from "@/components/owner/PictureEditor";
import type { Crop } from "@/content/picture-slots";
import { emptyProject, type ProjectInput, type ProjectStatus, type StoredPicture } from "@/lib/project-form";
import { saveProjectAction } from "../project-actions";
import { DetailsEditor } from "./DetailsEditor";
import { edited, stored } from "./picture";
import { ProjectStatusPill } from "./ProjectStatusPill";

const LISTS = ["designDirection", "materials", "furniture", "credits"] as const;
type ListKey = (typeof LISTS)[number];
type DraftRoom = { key: string; name: string; text: string; picture: StoredPicture | null };
/** While editing, the lists are the text of their boxes, one item per line, and a room may not have its picture yet. */
type Draft = Omit<ProjectInput, ListKey | "rooms"> & Record<ListKey, string> & { rooms: DraftRoom[] };

const toDraft = (p: ProjectInput): Draft => ({
  ...p,
  ...(Object.fromEntries(LISTS.map((k) => [k, p[k].join("\n")])) as Record<ListKey, string>),
  rooms: p.rooms.map((r, i) => ({ ...r, key: `r${i}` })),
});
const split = (s: string) =>
  s
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

const storyFields = [
  ["overview", "Project overview"],
  ["brief", "Client brief"],
  ["challenge", "Design challenge"],
  ["concept", "Design concept"],
  ["solution", "Design solution"],
  ["contribution", "Your contribution"],
] as const;

const coverCrops: Crop[] = [
  { label: "Computer", ratio: "21 / 10" },
  { label: "Phone", ratio: "4 / 5" },
];
const roomCrops: Crop[] = [
  { label: "Computer", ratio: "16 / 10" },
  { label: "Phone", ratio: "4 / 5" },
];

type Props = { slug: string | null; status: ProjectStatus; seed: boolean; initial: ProjectInput; justSaved?: boolean };

/** Everything about one project on a single page. Nothing reaches the website until it is saved. */
export function ProjectEditor({ slug, status, seed, initial, justSaved }: Props) {
  const router = useRouter();
  const [d, setD] = useState(() => toDraft(initial));
  const [dirty, setDirty] = useState(false);
  const [permission, setPermission] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(justSaved ? { ok: true, text: "Saved." } : null);
  const [saving, start] = useTransition();
  const edits = useRef(0);
  const created = useRef(false);

  const change = (update: (d: Draft) => Draft) => {
    edits.current++;
    setD(update);
    setDirty(true);
    setNote(null);
  };
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => change((x) => ({ ...x, [k]: v }));

  useEffect(() => {
    if (!dirty) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [dirty]);

  // Next keeps the "Add a project" page as it was when left: once its project exists, empty it for the next one
  useEffect(
    () => () => {
      if (!created.current) return;
      created.current = false;
      setD(toDraft(emptyProject));
      setNote(null);
    },
    [],
  );

  const save = (to: ProjectStatus) => {
    const bare = d.rooms.findIndex((r) => !r.picture);
    if (bare >= 0) {
      setNote({ ok: false, text: `Please choose a picture for room ${bare + 1}, or remove that room.` });
      return;
    }
    const input: ProjectInput = {
      ...d,
      ...(Object.fromEntries(LISTS.map((k) => [k, split(d[k])])) as Record<ListKey, string[]>),
      rooms: d.rooms.map((r) => ({ name: r.name, text: r.text, picture: r.picture! })),
    };
    const sent = edits.current;
    start(async () => {
      const r = await saveProjectAction(slug, to, input, permission).catch(() => ({
        ok: false as const,
        message: "Saving did not go through. Please check your connection and try again.",
      }));
      if (!r.ok) {
        setNote({ ok: false, text: r.message });
        return;
      }
      if (edits.current === sent) setDirty(false); // not if something was typed while it was being saved
      setPermission(false);
      setNote({ ok: true, text: to === "private" ? "Saved. Only you can see it." : "Saved. The website is up to date." });
      if (slug) return;
      created.current = true;
      router.replace(`/owner/projects/${r.slug}?saved=1`);
    });
  };

  const field = (k: "name" | "category" | "location" | "style", label: string, hint?: string) => (
    <label className="grid content-start gap-1 text-small font-medium">
      {label}
      <input name={k} value={d[k]} onChange={(e) => set(k, e.target.value)} maxLength={k === "category" ? 80 : 120} className="owner-field" />
      {hint && <span className="font-normal text-taupe">{hint}</span>}
    </label>
  );
  const list = (k: ListKey, label: string, hint: string) => (
    <label className="grid gap-1 text-small font-medium">
      {label}
      <span className="font-normal text-taupe">{hint}</span>
      <textarea name={k} value={d[k]} onChange={(e) => set(k, e.target.value)} rows={5} className="owner-field" />
    </label>
  );
  const gallery = (k: "renders" | "photography" | "layouts", what: string) => (
    <GalleryEditor what={what} value={d[k]} onChange={(update) => change((x) => ({ ...x, [k]: update(x[k]) }))} />
  );
  const setRoom = (key: string, patch: Partial<DraftRoom>) => change((x) => ({ ...x, rooms: x.rooms.map((r) => (r.key === key ? { ...r, ...patch } : r)) }));
  const setColour = (i: number, patch: Partial<Draft["palette"][number]>) => change((x) => ({ ...x, palette: x.palette.map((c, k) => (k === i ? { ...c, ...patch } : c)) }));

  return (
    <div className="pb-28">
      <Link
        href="/owner/projects"
        className="text-small underline underline-offset-4"
        onNavigate={(e) => {
          if (dirty && !window.confirm("Leave without saving your changes?")) e.preventDefault();
        }}
      >
        ← All projects
      </Link>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <h1 className="serif text-[2.2rem] leading-tight break-words">{d.name || "New project"}</h1>
        <ProjectStatusPill status={status} />
      </div>
      <p className="mt-2 max-w-[70ch] text-small text-taupe">
        Fill in what you have: parts left empty do not appear on the website. You can save at any time and come back later.
      </p>

      <div className="mt-8 grid max-w-[1000px] gap-3">
        <Part title="The basics" open>
          <div className="grid gap-4 sm:grid-cols-2">
            {field("name", "Project name")}
            {field("category", "Type of project")}
            {field("location", "Location", "For example: Bengaluru, India")}
            {field("style", "Design style", "For example: Neo-Classical")}
          </div>
          <label className="grid gap-1 text-small font-medium">
            Short introduction
            <span className="font-normal text-taupe">One or two sentences under the name. Google shows them too.</span>
            <textarea name="summary" value={d.summary} onChange={(e) => set("summary", e.target.value)} rows={3} maxLength={600} className="owner-field" />
          </label>
          <label className="grid gap-1 text-small font-medium">
            If this was done while working elsewhere
            <span className="font-normal text-taupe">Say so, and name the team. For example: “Designed while at …, with the … design team.”</span>
            <input name="attribution" value={d.attribution} onChange={(e) => set("attribution", e.target.value)} maxLength={400} className="owner-field" />
          </label>
          <label className="flex items-center gap-2.5 text-small font-medium">
            <input type="checkbox" checked={d.featured} onChange={(e) => set("featured", e.target.checked)} className="size-4 accent-[var(--espresso)]" />
            Also show it on the home page (the first three in your order appear there)
          </label>
        </Part>

        <Part title="Cover picture" info={d.cover ? "Chosen" : "None yet"} open>
          <PictureEditor value={edited(d.cover)} onChange={(p) => set("cover", stored(p))} crops={coverCrops} minWidth={1600} />
        </Part>

        <Part title="The story" info={count(Object.values(d.story).filter((s) => s.trim()).length, "part")}>
          {storyFields.map(([k, label]) => (
            <label key={k} className="grid gap-1 text-small font-medium">
              {label}
              <textarea
                name={`story-${k}`}
                value={d.story[k]}
                onChange={(e) => change((x) => ({ ...x, story: { ...x.story, [k]: e.target.value } }))}
                rows={4}
                maxLength={4000}
                className="owner-field"
              />
            </label>
          ))}
          {list("designDirection", "Design direction", "The ideas that guided the design, one per line.")}
        </Part>

        <Part title="3D visualisations" info={count(d.renders.length, "picture")}>
          {gallery("renders", "visualisation")}
        </Part>
        <Part title="Photographs of the finished home" info={count(d.photography.length, "picture")}>
          {gallery("photography", "photograph")}
        </Part>
        <Part title="Floor plans and drawings" info={count(d.layouts.length, "picture")}>
          <p className="text-small text-taupe">Pictures only (JPG or PNG). Save a PDF plan as a picture first.</p>
          {gallery("layouts", "drawing")}
        </Part>

        <Part title="Room by room" info={count(d.rooms.length, "room")}>
          <p className="text-small text-taupe">A walk through the home, in the order you would enter it. Each room has one picture.</p>
          {d.rooms.map((r, i) => (
            <div key={r.key} className="grid gap-4 border border-espresso/15 bg-white/60 p-4">
              <div className="flex items-start justify-between gap-4">
                <p className="serif text-[1.2rem]">
                  {i + 1}. {r.name || "New room"}
                </p>
                <RowButtons
                  what={`room ${i + 1}`}
                  index={i}
                  count={d.rooms.length}
                  onMove={(to) => set("rooms", moved(d.rooms, i, to))}
                  onRemove={() =>
                    set(
                      "rooms",
                      d.rooms.filter((x) => x.key !== r.key),
                    )
                  }
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid content-start gap-1 text-small font-medium">
                  Room
                  <input name="room-name" value={r.name} onChange={(e) => setRoom(r.key, { name: e.target.value })} maxLength={80} className="owner-field" />
                </label>
                <label className="grid content-start gap-1 text-small font-medium">
                  A sentence about it (optional)
                  <input name="room-text" value={r.text} onChange={(e) => setRoom(r.key, { text: e.target.value })} maxLength={400} className="owner-field" />
                </label>
              </div>
              <PictureEditor value={edited(r.picture)} onChange={(p) => setRoom(r.key, { picture: stored(p) })} crops={roomCrops} minWidth={1200} />
            </div>
          ))}
          {d.rooms.length < 20 && (
            <div>
              <button
                type="button"
                className="owner-btn owner-btn-line"
                onClick={() => change((x) => ({ ...x, rooms: [...x.rooms, { key: crypto.randomUUID(), name: "", text: "", picture: null }] }))}
              >
                Add a room
              </button>
            </div>
          )}
        </Part>

        <Part title="In the details" info={count(d.details.notes.length, "note")}>
          <p className="text-small text-taupe">One photograph with numbered notes on the things that make the room.</p>
          <DetailsEditor value={d.details} onChange={(update) => change((x) => ({ ...x, details: update(x.details) }))} />
        </Part>

        <Part title="Colours, materials and furniture" info={count(d.palette.length + split(d.materials).length + split(d.furniture).length, "item")}>
          <div>
            <p className="text-small font-medium">Colour palette</p>
            <ul className="mt-2 grid gap-2">
              {d.palette.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input type="color" value={c.hex} onChange={(e) => setColour(i, { hex: e.target.value })} aria-label={`Colour ${i + 1}`} className="h-10 w-12 shrink-0 border border-espresso/20" />
                  <input
                    value={c.name}
                    onChange={(e) => setColour(i, { name: e.target.value })}
                    maxLength={60}
                    placeholder="Name, e.g. Warm ivory"
                    aria-label={`Name of colour ${i + 1}`}
                    className="owner-field min-w-0 max-w-[320px]"
                  />
                  <RowButtons
                    what={`colour ${i + 1}`}
                    index={i}
                    count={d.palette.length}
                    onMove={(to) => set("palette", moved(d.palette, i, to))}
                    onRemove={() =>
                      set(
                        "palette",
                        d.palette.filter((_, k) => k !== i),
                      )
                    }
                  />
                </li>
              ))}
            </ul>
            {d.palette.length < 12 && (
              <button type="button" className="owner-btn owner-btn-line mt-3" onClick={() => set("palette", [...d.palette, { name: "", hex: "#c9bdae" }])}>
                Add a colour
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {list("materials", "Materials", "One per line.")}
            {list("furniture", "Furniture", "One per line.")}
          </div>
        </Part>

        <Part title="Credits" info={count(split(d.credits).length, "credit")}>
          {list("credits", "Photographers, partners and others to thank", "One per line.")}
        </Part>
      </div>

      {/* always in reach, however long the form */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-espresso/20 bg-ivory px-5 py-3 md:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-4 gap-y-2">
          <button type="button" disabled={saving} onClick={() => save(status)} className="owner-btn owner-btn-solid disabled:opacity-60">
            {saving ? "Saving…" : "Save"}
          </button>
          {status !== "published" && (
            <button type="button" disabled={saving || !permission} onClick={() => save("published")} className="owner-btn owner-btn-line disabled:opacity-40">
              Publish
            </button>
          )}
          {status !== "private" && (
            <button type="button" disabled={saving} onClick={() => save("private")} className="owner-btn owner-btn-line disabled:opacity-60">
              Make private
            </button>
          )}
          {seed && status === "private" && (
            <button type="button" disabled={saving} onClick={() => save("placeholder")} className="owner-btn owner-btn-line disabled:opacity-60">
              Show with placeholders
            </button>
          )}
          {slug && !dirty && (
            <a href={`/preview/${slug}`} target="_blank" rel="noreferrer" className="text-small underline underline-offset-4">
              Preview
            </a>
          )}
          <p role={note && !note.ok ? "alert" : "status"} className={`text-small ${note && !note.ok ? "text-[#8a3324]" : "text-taupe"}`}>
            {note?.text ?? (dirty ? "Not saved yet" : "")}
          </p>
          {status !== "published" && (
            <label className="flex items-start gap-2 text-[0.8rem] leading-snug text-taupe sm:ml-auto sm:max-w-[44ch]">
              <input type="checkbox" name="permission" checked={permission} onChange={(e) => setPermission(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[var(--espresso)]" />
              To publish: I may show this project and these pictures, and work done for an employer says so.
            </label>
          )}
        </div>
      </div>
    </div>
  );
}

const count = (n: number, what: string) => (n ? `${n} ${what}${n === 1 ? "" : "s"}` : "Empty");

/** One foldable part of the form, with a word on what is in it. */
function Part({ title, info, open, children }: { title: string; info?: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border border-espresso/15 bg-white/40">
      <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span className="serif text-[1.25rem]">{title}</span>
        <span className="ml-auto text-small text-taupe">{info}</span>
        <span aria-hidden className="text-taupe transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="grid gap-6 border-t border-espresso/10 px-5 py-6">{children}</div>
    </details>
  );
}
