import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("search-button")
export class SearchButton extends LitElement {
  static styles = css`
    button {
      padding: var(--search-button-padding, 8px 16px);
      font-size: var(--search-button-font-size, 16px);
      background: var(--search-button-bg, #007bff);
      color: var(--search-button-text-color, white);
      border: var(--search-button-border, none);
      border-radius: var(--search-button-radius, 4px);
      cursor: pointer;
    }
    button:hover {
      background: var(--search-button-hover-bg, #0056b3);
    }
  `;

  private _onClick() {
    this.dispatchEvent(
      new CustomEvent("search-click", {
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    return html`<button @click=${this._onClick}>Search</button>`;
  }
}

