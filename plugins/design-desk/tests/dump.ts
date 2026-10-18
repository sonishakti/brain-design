// Preview kit: prints a mounted view's drawn tree as one line render.mjs reads.
//
//   DUMP:<name>:<json of the drawn tree>
//
// A name ending in `.terminal` says the view was mounted on the terminal surface; every other
// name renders as a desktop side pane (light and dark). A name starting with `band` or `route`
// renders above a composer mock, where the band sits.
//
// A plugin test cannot import from outside its plugin folder, so copy this file in:
//   cp <kit>/dump.ts <plugin>/tests/dump.ts      then in the test file:  import { dump } from './dump'
// (It is not a *.test.ts file, so the runner does not run it on its own.) Or paste the function
// into the test file itself.

/** The test runtime's console, reached through globalThis: the plugin's tsconfig has no DOM lib. */
const out = (globalThis as unknown as { console: { log: (line: string) => void } }).console

/** Prints `DUMP:<name>:<json>` for one mounted view. Names must not contain a colon or spaces. */
export const dump = async (name: string, view: { drawn: () => Promise<unknown> }): Promise<void> => {
  if (/[:\s]/.test(name)) throw new Error(`dump name "${name}" must not contain a colon or spaces`)
  const tree = await view.drawn()
  // One line: JSON.stringify escapes any newline inside a string.
  out.log(`DUMP:${name}:${JSON.stringify(tree)}`)
}
