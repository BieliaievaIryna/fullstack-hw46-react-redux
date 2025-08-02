import type { RootState } from "./store";

export const selectUser = (state: RootState) => state.user.currentUser;
export const selectLoading = (state: RootState) => state.user.isLoading;
export const selectError = (state: RootState) => state.user.error;
