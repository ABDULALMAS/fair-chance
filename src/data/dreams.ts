export type Dream =
  | "Doctor"
  | "Engineer"
  | "Teacher"
  | "Civil Servant"
  | "Scientist"
  | "Artist"
  | "Entrepreneur"
  | "Other";

export const DREAMS: Dream[] = [
  "Doctor",
  "Engineer",
  "Teacher",
  "Civil Servant",
  "Scientist",
  "Artist",
  "Entrepreneur",
  "Other",
];

export const DREAM_COLORS: Record<Dream, string> = {
  Doctor: "bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200",
  Engineer: "bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-200",
  Teacher: "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200",
  "Civil Servant":
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200",
  Scientist:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200",
  Artist:
    "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950/50 dark:text-fuchsia-200",
  Entrepreneur:
    "bg-orange-100 text-orange-800 dark:bg-orange-950/50 dark:text-orange-200",
  Other: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
};
