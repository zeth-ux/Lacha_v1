// The dialect is a setting, never hard-coded in logic (CLAUDE.md rule 9).
// To add another state later, add an entry here and switch ACTIVE_DIALECT.

export type Dialect = {
  id: string;
  state: string; // state name, shown in the UI
  name: string; // what locals call the dialect
  clipGoal: number; // collective goal for the progress bar
};

export const DIALECTS = {
  kelantan: {
    id: "kelantan",
    state: "Kelantan",
    name: "Kelate",
    clipGoal: 5000,
  },
} satisfies Record<string, Dialect>;

export const ACTIVE_DIALECT: Dialect = DIALECTS.kelantan;
