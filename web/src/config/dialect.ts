export type Dialect = {
  id: string;
  state: string;
  name: string;
  clipGoal: number;
  districts: string[]; // add this
};

export const DIALECTS = {
  kelantan: {
    id: "kelantan",
    state: "Kelantan",
    name: "Kelate",
    clipGoal: 5000,
    districts: [
      "Kota Bharu", "Pasir Mas", "Tumpat", "Bachok", "Pasir Puteh",
      "Tanah Merah", "Machang", "Kuala Krai", "Gua Musang", "Jeli",
      "Luar Kelantan",
    ],
  },
} satisfies Record<string, Dialect>;