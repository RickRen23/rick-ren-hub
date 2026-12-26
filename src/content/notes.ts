export type NoteBlock = {
  kind: "heading" | "paragraph" | "statement" | "equation";
  text: string;
  label?: string;
};

export type NotebookNote = {
  id: string;
  title: string;
  description: string;
  course: string;
  date: string;
  tags: string[];
  sourceUrl: string;
  sectionUrl: string;
  blocks: NoteBlock[];
};

export const notebookUrl = "https://rickren23.github.io/Rick-s-Math-Note/";

// Curated excerpts from Rick's published notebook. Keep the notebook as the
// canonical source; these small, local excerpts also work without a live embed.
// Current selection: Egoroff's theorem (MAT357), normed spaces and
// compactness (MAT158), and the diffeomorphism decomposition of GL(n).
export const notebookNotes: NotebookNote[] = [
  {
    id: "egoroff",
    title: "Egoroff's Theorem",
    description: "Almost everywhere is not yet uniformly. Egoroff finds the small exceptional set — and shows exactly where finite measure is doing the work.",
    course: "MAT357",
    date: "2026-12-26",
    tags: ["Measure Theory", "MAT357", "real analysis", "uniform convergence", "almost everywhere", "测度论", "一致收敛"],
    sourceUrl: `${notebookUrl}mat357/egoroff's-theorem`,
    sectionUrl: `${notebookUrl}mat357/egoroff's-theorem`,
    blocks: [
      { kind: "heading", text: "The theorem" },
      { kind: "statement", label: "Egoroff", text: "Suppose μ(X) < ∞ and fₙ → f almost everywhere for measurable complex-valued functions on X. For every ε > 0 there is a measurable E ⊂ X with μ(E) < ε such that fₙ → f uniformly on Eᶜ." },
      { kind: "paragraph", text: "Almost-everywhere convergence asks for a null set of exceptions. Uniform convergence asks for one cutoff that controls every remaining point. On a finite measure space, Egoroff says the two demands differ only by a set of arbitrarily small measure." },
      { kind: "heading", text: "Why the proof works" },
      { kind: "paragraph", text: "For each accuracy 1/k, collect the points that are still off by at least 1/k somewhere in the tail. These bad-tail sets shrink as the tail moves right, and their intersection is null because the functions converge almost everywhere. Finiteness of μ(X) turns that shrinking into small measure." },
      { kind: "equation", text: "A_{n,k} = ⋃_{j ≥ n} { x ∈ X : |f_j(x) − f(x)| ≥ 1/k }" },
      { kind: "statement", label: "The collapse", text: "Continuity of measure from above gives μ(A_{nₖ,k}) → 0 along nₖ → ∞. Choose nₖ so that μ(A_{nₖ,k}) < ε/2ᵏ, and set E = ⋃ₖ A_{nₖ,k}. Then μ(E) < ε, and on Eᶜ the inequality |f_j(x) − f(x)| < 1/k holds for every j ≥ nₖ." },
      { kind: "heading", text: "Finite measure is doing real work" },
      { kind: "paragraph", text: "On ℝ with Lebesgue measure, take fₙ = 1_{(n,∞)}. Then fₙ → 0 pointwise, but every finite-measure set leaves points of arbitrarily large x outside it, so sup over Eᶜ of |fₙ| stays equal to 1. The bad tails no longer shrink in measure, and uniform convergence on Eᶜ fails." },
      { kind: "paragraph", text: "The proof also absorbs the exceptional null set into E: convergence almost everywhere is enough, because the points of non-convergence lie in E and are discarded with it." },
    ],
  },
  {
    id: "normed-spaces",
    title: "From the Real Line to Normed Spaces",
    description: "What survives when analysis leaves the real line — and why compactness has to come with us.",
    course: "MAT158",
    date: "2026-11-07",
    tags: ["Advanced Calculus", "analysis", "topology", "compactness", "infinite dimension", "紧致性", "无限维"],
    sourceUrl: `${notebookUrl}mat158/from-the-real-line-to-normed-spaces`,
    sectionUrl: `${notebookUrl}mat158/from-the-real-line-to-normed-spaces#16-the-package-unpacked`,
    blocks: [
      { kind: "heading", text: "The package, unpacked" },
      { kind: "paragraph", text: "On the real line the interval [a,b] is both connected and compact, which is why the split is invisible at first. The intermediate value theorem uses connectedness; the extreme value theorem uses compactness." },
      { kind: "statement", label: "Connectedness", text: "The intermediate value theorem is a theorem about connectedness, not about compactness. The space ℝ is connected but not compact, and IVT holds on ℝ." },
      { kind: "statement", label: "Compactness", text: "If K is compact and f : K → ℝ is continuous, then f is bounded and attains its maximum and minimum on K." },
      { kind: "paragraph", text: "In ℝⁿ, “closed and bounded” is equivalent to compactness. Their equivalence with compactness is a finite-dimensional accident. In infinite dimensions it collapses." },
      { kind: "heading", text: "What fails in infinite dimension?" },
      { kind: "paragraph", text: "The closed unit ball of an infinite-dimensional normed space is not compact. In ℓ², the orthonormal basis has no convergent subsequence: different basis vectors remain a fixed distance apart." },
      { kind: "equation", text: "‖eₙ − eₘ‖ = √2  (n ≠ m)" },
      { kind: "paragraph", text: "The correct response is not to abandon the theorems but to isolate the hypothesis they need and to find other ways of verifying it. That hypothesis is compactness." },
      { kind: "statement", label: "The next question", text: "Weak topologies, equicontinuity, and minimizing sequences recover enough convergence to make existence proofs possible again." },
    ],
  },
  {
    id: "gl-qr",
    title: "The Diffeomorphism Decomposition of GL(n)",
    description: "QR decomposition, positive diagonals, and the smooth coordinates behind GL₃(ℝ) ≅ O(3) × ℝ⁶.",
    course: "MAT158",
    date: "2026-11-26",
    tags: ["Differential Geometry", "MAT158", "linear algebra", "QR decomposition", "Lie groups", "微分几何", "线性代数", "QR分解"],
    sourceUrl: `${notebookUrl}mat158/gl_qr_diffeomorphism`,
    sectionUrl: `${notebookUrl}mat158/gl_qr_diffeomorphism`,
    blocks: [
      { kind: "heading", text: "The idea" },
      { kind: "paragraph", text: "QR decomposition separates an invertible matrix into an orthogonal factor and an upper-triangular factor. Positive diagonal entries can be turned into arbitrary real coordinates by the logarithm. The result is a global coordinate system, not merely a local chart." },
      { kind: "statement", label: "QR with positive diagonal", text: "Every A ∈ GLₙ(𝔽), for 𝔽 = ℝ or ℂ, has a unique factorization A = QR with Q*Q = I, R upper triangular, and every diagonal entry of R positive. Both Q and R depend smoothly on A." },
      { kind: "heading", text: "The real case" },
      { kind: "equation", text: "GL₃(ℝ) ≅ O(3) × ℝ⁶" },
      { kind: "paragraph", text: "Write A = QR with r_jj > 0. The map Φ(A) = (Q, (log r₁₁, log r₂₂, log r₃₃, r₁₂, r₁₃, r₂₃)) has the smooth inverse (Q, x) ↦ Q · R(x), where R(x) has diagonal e^{x₁}, e^{x₂}, e^{x₃} and upper entries x₄, x₅, x₆." },
      { kind: "paragraph", text: "Gram–Schmidt constructs Q and R from the columns of A; running it again on QR recovers the same factors. That gives smooth inverses, so Φ is a diffeomorphism." },
      { kind: "heading", text: "The complex case" },
      { kind: "paragraph", text: "Over ℂ, Q is unitary and R is upper triangular with positive real diagonal. Each diagonal entry contributes one coordinate, log r_jj; each strictly upper-triangular entry contributes a complex number, hence two real coordinates. The count is n + 2·C(n,2) = n²." },
      { kind: "equation", text: "GLₙ(ℂ) ≅ U(n) × ℝ^{n²}" },
      { kind: "paragraph", text: "The same proof works uniformly: positive-diagonal QR, logarithmic coordinates, and the smooth inverse. The real GL₃ case shows the mechanism; the complex family carries the pattern in every dimension." },
    ],
  },
];

export function findNote(id: string) {
  return notebookNotes.find((note) => note.id === id);
}
