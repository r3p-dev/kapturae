# Code style

ESLint and Prettier check a part of these rules. The rest is checked by reading.
When you add a file, first open one of the same kind and follow it.

## Names

- Files and folders are `snake_case`, also for Svelte components. Names that
  SvelteKit requires, such as `+page.svelte` and `service-worker.ts`, stay as
  they are.
- Classes, types, and components are `PascalCase`. Variables and functions are
  `camelCase`. Fixed values may be `UPPER_CASE`.
- Do not shorten words: `request`, not `req`. Common terms such as `id`, `url`,
  and `ctx` are fine.
- Use one word for one thing.
- A boolean reads as a positive statement: `isActive`, `canUndo`.
- A function that changes something starts with a verb: `clearShots`.

## Files and folders

- TypeScript everywhere.
- Do not make a folder for one file.
- Import with `$lib`, or with a relative path inside the same folder.

## Functions and statements

- A function does one job. Look for a split when it passes 40 lines.
- Named functions use `function`. Arrow functions are for callbacks.
- Use methods, not getters or setters.
- Private members start with `#`.
- Do not pass a bare `true` or `false`. Pass an object with a name.
- Always use braces. Return early.
- Use `const` unless the value changes, and `for...of` for loops.
- Do not nest ternaries, and do not assign a ternary to a variable. Use `if`. A
  small ternary in markup is fine.
- Store the result of `await` before you read from it.

## Types and errors

- Do not use `any`. Use a real type, or `unknown` with a check.
- Avoid `as` and `!`. Where one is needed, a comment says why it is safe.
- Use an `interface` for the shape of an object.
- Throw only errors. Catch only what you can handle.

## Comments

- Use `/** ... */` with whole sentences.
- The first sentence says what the code does. More explanation follows after an
  empty line.
- Explain why, not what the code already says.

## Components

- Components used by several pages are in `atoms`, `molecules`, `organisms`, and
  `ui`. Parts of one page are in `landing`, `session/shoot`, and `session/edit`.
- Markup that is used once stays in the page. A component gets its own file when
  two files use it, or when it is large.
- A component has an `interface Props` above its `$props()`.
- `$state` always has a type: `$state<number>(0)`, `$state<string | null>(null)`.
- Colors come from the theme variables in `src/routes/layout.css`.
- All date formats are in `src/lib/date.ts`.

## Texts

- Every text is in `src/lib/messages` or `src/lib/legal`, in both languages.
- Do not use arrows, check marks, stars, emoji, or long dashes in texts. Use an
  icon or plain words.
- A short dash is only for ranges.
- Change `LEGAL_UPDATED` when a legal text changes.

## Tests

- Name a test file after the feature.
- Add a browser test only for something a unit test cannot check.
- Never weaken a test to make it pass.
- Test the normal case and the important refusals.
