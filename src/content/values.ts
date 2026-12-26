/** How I work. Each value comes with something a reader can check. */
export const values: { title: string; text: string; proof?: string }[] = [
  {
    title: "I own it to the end.",
    text: "Design, code, release, documentation, and the server bill after that. You don’t have to chase me or look for who is responsible.",
    proof: "At GRAIXL I lead the work from architecture to release. My four projects are my own from idea to hosting.",
  },
  {
    title: "I get obsessed with the product.",
    text: "I use it the way a customer would, and small problems bother me until they’re gone.",
    proof: "Storeysun’s AI search got 23 of 30 test searches right. I kept working on it until it got 28.",
  },
  {
    title: "I don’t watch the clock when it’s urgent.",
    text: "If something important breaks, I stay with it until it works. Then I find out why it broke.",
  },
  {
    title: "You hear the bad news first.",
    text: "Honest timelines, early warnings and clear trade-offs. When I don’t know, I say that too.",
    proof: "My projects publish their weak results too: when a commit was to blame, PulseBoard put the right one first in only half of the tests.",
  },
  {
    title: "AI writes code. I answer for it.",
    text: "I use Claude Code a lot, because it’s fast. Automated tests check the result, and I test the critical parts and the edge cases by hand.",
    proof: "Testing showed PulseBoard blaming an innocent commit in 10 of 10 cases. I fixed it, and now it’s 0 of 10.",
  },
];
