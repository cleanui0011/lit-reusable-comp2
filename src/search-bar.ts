import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("search-bar")
export class SearchBar extends LitElement {
  static styles = css`
    input {
      padding: var(--search-bar-padding, 8px);
      font-size: var(--search-bar-font-size, 16px);
      width: var(--search-bar-width, 200px);
      border: var(--search-bar-border, 1px solid #ccc);
      border-radius: var(--search-bar-radius, 4px);
      color: var(--search-bar-text-color, black);
      background: var(--search-bar-bg, white);
    }
  `;

  private _onInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.dispatchEvent(
      new CustomEvent<string>("search-input", {
        detail: input.value,
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    return html`<input
      type="text"
      placeholder="Search..."
      @input=${this._onInput}
    />`;
  }
}

