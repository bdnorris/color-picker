import { defineStore, acceptHMRUpdate } from "pinia";

export interface PaletteColor {
	color: string;
}

export const usePaletteStore = defineStore("palette", {
	state: () => ({
		colors: [
			{
				color: "hsl(210, 80%, 50%)",
			},
			{
				color: "hsl(190, 40%, 50%)",
			},
		] satisfies PaletteColor[],
	}),
	actions: {
		addColor(color: string) {
			this.colors.push({ color });
		},
	},
});

if (import.meta.hot) {
	import.meta.hot.accept(acceptHMRUpdate(usePaletteStore, import.meta.hot));
}
