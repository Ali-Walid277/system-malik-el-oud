import { create } from "zustand";

const useAppStore = create((set) => ({
  // Sidebar
  isSidebarOpen: true,

  toggleSidebar: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),

  // Current Branch
  selectedBranch: null,

  setSelectedBranch: (branch) => set({ selectedBranch: branch }),
}));

export default useAppStore;
