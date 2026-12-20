import { defineStore, acceptHMRUpdate } from "pinia";

export interface PaletteColor {
	color: string;
}

export const usePaletteStore = defineStore("palette", {
	state: () => ({
		colors: [] as PaletteColor[],
	}),
	actions: {
		addColor(color: string) {
			this.colors.push({ color });
		},
		removeColor(color: string) {
			this.colors = this.colors.filter((item) => item.color !== color);
		},
	},
	persist: true,
});

if (import.meta.hot) {
	import.meta.hot.accept(acceptHMRUpdate(usePaletteStore, import.meta.hot));
}
