import { create } from "zustand";

type WorkflowState = {
  currentAnswer: string;
  setCurrentAnswer: (answer: string) => void;
  reset: () => void;
};

export const useWorkflowStore = create<WorkflowState>((set) => ({
  currentAnswer: "",
  setCurrentAnswer: (answer) => set({ currentAnswer: answer }),
  reset: () => set({ currentAnswer: "" }),
}));
