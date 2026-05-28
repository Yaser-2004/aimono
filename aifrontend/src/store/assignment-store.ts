import { create } from "zustand";

export type QuestionTypeRow = {
  id: string;
  type: string;
  count: number;
  marks: number;
};

export type GenStep =
  | "idle"
  | "structuring"
  | "generating"
  | "sectioning"
  | "finalizing"
  | "done";

export type Question = {
  text: string;
  difficulty: "Easy" | "Medium" | "Hard";
  marks: number;
};

export type Section = {
  title: string;
  instructions: string;
  questions: Question[];
};

export type Paper = {
  school: string;
  subject: string;
  className: string;
  timeAllowed: string;
  maxMarks: number;
  sections: Section[];
  answerKey: string[];
};

export type FormState = {
  title: string;
  subject: string;
  className: string;
  dueDate: string;
  questionTypes: QuestionTypeRow[];
  difficulty: { easy: number; medium: number; hard: number };
  instructions: string;
  fileName?: string;
};

type Store = {
  form: FormState;
  setForm: (patch: Partial<FormState>) => void;
  addType: () => void;
  removeType: (id: string) => void;
  updateType: (id: string, patch: Partial<QuestionTypeRow>) => void;
  reset: () => void;

  step: GenStep;
  progress: number;
  setStep: (s: GenStep) => void;
  setProgress: (n: number) => void;

  paper?: Paper;
  setPaper: (p: Paper) => void;

  assignments: { id: string; title: string; assignedOn: string; due: string }[];
  addAssignment: (a: { title: string; due: string }) => void;
};

const initialForm: FormState = {
  title: "",
  subject: "",
  className: "",
  dueDate: "",
  questionTypes: [
    { id: crypto.randomUUID(), type: "Multiple Choice Questions", count: 5, marks: 1 },
    { id: crypto.randomUUID(), type: "Short Questions", count: 3, marks: 2 },
  ],
  difficulty: { easy: 40, medium: 40, hard: 20 },
  instructions: "",
};

export const useAssignmentStore = create<Store>((set) => ({
  form: initialForm,
  setForm: (patch) => set((s) => ({ form: { ...s.form, ...patch } })),
  addType: () =>
    set((s) => ({
      form: {
        ...s.form,
        questionTypes: [
          ...s.form.questionTypes,
          { id: crypto.randomUUID(), type: "Long Answer", count: 2, marks: 5 },
        ],
      },
    })),
  removeType: (id) =>
    set((s) => ({
      form: {
        ...s.form,
        questionTypes: s.form.questionTypes.filter((q) => q.id !== id),
      },
    })),
  updateType: (id, patch) =>
    set((s) => ({
      form: {
        ...s.form,
        questionTypes: s.form.questionTypes.map((q) =>
          q.id === id ? { ...q, ...patch } : q,
        ),
      },
    })),
  reset: () => set({ form: initialForm, step: "idle", progress: 0, paper: undefined }),

  step: "idle",
  progress: 0,
  setStep: (s) => set({ step: s }),
  setProgress: (n) => set({ progress: n }),

  setPaper: (paper) => set({ paper }),

  assignments: [],
  addAssignment: ({ title, due }) =>
    set((s) => ({
      assignments: [
        {
          id: crypto.randomUUID(),
          title,
          assignedOn: new Date().toLocaleDateString("en-GB").replaceAll("/", "-"),
          due,
        },
        ...s.assignments,
      ],
    })),
}));