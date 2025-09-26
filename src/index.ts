import "./search-bar";
import "./search-button";

// Wire up logic here instead of index.html
const bar = document.getElementById("bar") as HTMLElement;
const btn = document.getElementById("btn") as HTMLElement;

let searchValue = "";

bar?.addEventListener("search-input", (e: Event) => {
  const customEvent = e as CustomEvent<string>;
  searchValue = customEvent.detail;
});

btn?.addEventListener("search-click", () => {
  alert("Search clicked with value: " + searchValue);
});

// export types for TS consumers
export type { SearchButton } from "./search-button";
export type { SearchBar } from "./search-bar";