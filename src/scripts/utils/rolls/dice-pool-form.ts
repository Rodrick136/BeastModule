import { markRaw } from "vue";
import type { RollOptions } from "./rolls";

const { ApplicationV2 } = foundry.applications.api;

type ApplicationRenderOptions =
  foundry.applications.types.ApplicationRenderOptions;

export type MessageMode = "public" | "gm" | "blind" | "self";

export type DicePoolOptions = {
  cat: string;
  name: string;
  messageMode?: MessageMode;
  rollOptions?: Partial<RollOptions>;
};

export class DicePoolForm extends ApplicationV2 {
  actor: ActorSheet.Any["actor"] | null;
  dicePoolOptions: DicePoolOptions;
  constructor(actor: ActorSheet.Any["actor"] | null, options: DicePoolOptions) {
    super();
    this.actor = actor;
    this.dicePoolOptions = options;
  }
  static override DEFAULT_OPTIONS = {
    id: `form-${crypto.randomUUID()}`,
    window: {
      framed: true,
      title: "Dice Pool Options",
      resizable: true,
    },
    position: {
      width: "auto" as const,
      height: "auto" as const,
    },
  };

  override async _renderHTML(
    _context: foundry.applications.api.ApplicationV2.RenderContext,
    _options: ApplicationRenderOptions,
  ): Promise<HTMLElement> {
    const element = document.createElement("beast-dice-pool-options");
    //@ts-expect-error
    element.application = markRaw(this);
    return element;
  }

  override async _replaceHTML(
    result: Element,
    content: HTMLElement,
    _options: ApplicationRenderOptions,
  ): Promise<void> {
    content.innerHTML = "";
    content.appendChild(result);
  }
}
