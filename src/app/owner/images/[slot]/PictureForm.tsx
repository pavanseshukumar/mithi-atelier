"use client";

import { useActionState, useState } from "react";
import { PictureEditor, type EditedPicture } from "@/components/owner/PictureEditor";
import type { Crop } from "@/content/picture-slots";
import { savePictureAction, type PictureFormState } from "../../picture-actions";

export function PictureForm({ slotId, initial, crops, minWidth }: { slotId: string; initial: EditedPicture | null; crops: Crop[]; minWidth: number }) {
  const [state, action, pending] = useActionState<PictureFormState, FormData>(savePictureAction.bind(null, slotId), {});
  const [pic, setPic] = useState(initial);
  return (
    <form action={action}>
      <input type="hidden" name="driveId" value={pic?.driveId ?? ""} />
      <input type="hidden" name="focus" value={pic?.focus ?? ""} />
      <PictureEditor value={pic} onChange={setPic} crops={crops} minWidth={minWidth} altRequired />
      {state.message && (
        <p role="alert" className="mt-5 text-small text-[#8a3324]">
          {state.message}
        </p>
      )}
      <button disabled={pending} className="owner-btn owner-btn-solid mt-6 disabled:opacity-60">
        {pending ? "Saving…" : "Save and show on the website"}
      </button>
    </form>
  );
}
