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
// Current selection: Egoroff's theorem (MAT357), strict asymptotic order
// (CSC240), and the diffeomorphism decomposition of GL(n) (MAT158).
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
    id: "little-o",
    title: "Does Big-O without Theta imply little-o?",
    description: "Big-O minus Theta is not little-o. The difference is one quantifier — and a ratio that can keep returning to 1.",
    course: "CSC240",
    date: "2026-12-26",
    tags: ["Asymptotic Analysis", "CSC240", "logic", "quantifiers", "little-o", "渐近分析", "量词"],
    sourceUrl: `${notebookUrl}csc240/little-o-and-strict-asymptotic-order`,
    sectionUrl: `${notebookUrl}csc240/little-o-and-strict-asymptotic-order`,
    blocks: [
      { kind: "heading", text: "The temptation" },
      { kind: "paragraph", text: "Big-O gives an upper bound on the ratio f(n)/g(n). If the functions are not in the same Theta class, there is no positive lower bound. It is tempting to think the ratio must therefore tend to zero. It can instead keep coming back to one." },
      { kind: "statement", label: "What actually holds", text: "For positive functions, f ∈ o(g) implies f ∈ O(g) and f ∉ Θ(g). The converse fails in general. It becomes true when f(n)/g(n) has a finite limit." },
      { kind: "heading", text: "One quantifier apart" },
      { kind: "paragraph", text: "Negating f ∈ Ω(g) moves the quantifiers: for every c > 0 and every tail, some later term satisfies rₙ < c. Little-o demands a single cutoff after which every term satisfies rₙ < c." },
      { kind: "equation", text: "f ∉ Ω(g): ∀c > 0, ∀N, ∃n ≥ N with rₙ < c" },
      { kind: "equation", text: "f ∈ o(g): ∀c > 0, ∃N, ∀n ≥ N, rₙ < c" },
      { kind: "paragraph", text: "The first says every tail contains some small value; the second says one tail is entirely small. Big-O's upper bound gives no control over how often the ratio returns above a fixed threshold. One later term below 1/2 defeats Ω; it does not make the tail stay below 1/2." },
      { kind: "heading", text: "Odd and even" },
      { kind: "statement", label: "Counterexample", text: "Let g(n) = n, and let f(n) = n for odd n and f(n) = 1 for even n. Then f(n) ≤ g(n), so f ∈ O(g). But rₙ = f(n)/g(n) alternates between 1 and 1/n." },
      { kind: "equation", text: "lim inf rₙ = 0,   lim sup rₙ = 1" },
      { kind: "paragraph", text: "Theta fails because every even term drops below every proposed positive floor. Little-o fails because every odd term returns to 1. In every tail, the infimum is 0 and the supremum is 1." },
      { kind: "paragraph", text: "If rₙ → L, a positive limit L gives f ∈ Θ(g) via L/2 ≤ rₙ ≤ 3L/2 eventually. Hence f ∉ Θ(g) forces L = 0, exactly little-o for positive functions. The converse survives once the ratio is allowed to converge." },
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
