import { html } from "common-tags";
import { Logger } from "./logging";

export async function ConfirmationPrompt(): Promise<boolean> {
  // Dismissing the dialog resolves to null; treat that as "no".
  const confirmed = await foundry.applications.api.DialogV2.confirm({
    window: { title: "Confirmation" },
    content: "<p>Are you sure?</p>",
  });
  return confirmed ?? false;
}

type AnyDialogV2 = foundry.applications.api.DialogV2.Any;
const _contentDescriptionPrompt = html`<label>Number of Beats: </label>
  <input
    name="beats"
    type="number"
    min="1"
    value="1"
  />
  <label>Reason: </label>
  <textarea
    name="reason"
    type="text"
    autofocus
  ></textarea>`;
export async function BeatPrompt() {
  try {
    type Result = {
      event: Event;
      button: HTMLElement;
      dialog: AnyDialogV2;
      reason: string | null;
      beats: number | null;
    };
    const result = (await foundry.applications.api.DialogV2.prompt({
      window: {
        title: "Input Required",
      },
      content: _contentDescriptionPrompt,
      ok: {
        label: "Submit",
        callback: async (
          event: Event,
          button: HTMLButtonElement,
          dialog: AnyDialogV2,
        ) => {
          const elements = button.form?.elements;
          const reasonInput = elements?.namedItem("reason") as
            | HTMLTextAreaElement
            | null
            | undefined;
          const beatsInput = elements?.namedItem("beats") as
            | HTMLInputElement
            | null
            | undefined;
          let reason: string | null = reasonInput?.value ?? null;
          if (typeof reason !== "string" || reason.trim() === "") {
            reason = null;
          }
          let beats: number | null = beatsInput?.valueAsNumber ?? null;
          if (typeof beats !== "number" || Number.isNaN(beats)) {
            beats = null;
          }
          return { event, button, dialog, reason, beats };
        },
      },
    })) as unknown as Result;

    return result;
  } catch (error) {
    Logger("Error in DescriptionPrompt", { error }, "error");
    return null;
  }
}
