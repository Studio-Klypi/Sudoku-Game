import type { Nullable } from "~/types/utils/object";

interface GameState {
  grid: Nullable<any>;
}

export const useGameStore = defineStore("game", {
  state: (): GameState => ({
    grid: null,
  }),
  getters: {},
  actions: {
    loadSave() {},

    save() {},

    createGame() {},
  },
});
