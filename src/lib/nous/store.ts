import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Note = {
  id: string;
  entryId?: string;
  body: string;
  at: number;
};

type NousState = {
  saved: string[];
  notes: Note[];
  toggleSaved: (id: string) => void;
  addNote: (body: string, entryId?: string) => void;
  removeNote: (id: string) => void;
};

export const useNous = create<NousState>()(
  persist(
    (set) => ({
      saved: [],
      notes: [],
      toggleSaved: (id) =>
        set((state) => ({
          saved: state.saved.includes(id)
            ? state.saved.filter((item) => item !== id)
            : [id, ...state.saved],
        })),
      addNote: (body, entryId) =>
        set((state) => ({
          notes: [
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              entryId,
              body: body.trim(),
              at: Date.now(),
            },
            ...state.notes,
          ],
        })),
      removeNote: (id) =>
        set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),
    }),
    { name: "nous-caiet", skipHydration: true },
  ),
);
