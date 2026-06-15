// KaTeX stylesheet, imported only by this module. The module is dynamically
// imported by `renderMarkdown` exclusively when a document contains LaTeX, so
// the (sizeable) KaTeX CSS never ships for documents without formulas.
import "katex/dist/katex.min.css";

export default function KatexStyles() {
  return null;
}
