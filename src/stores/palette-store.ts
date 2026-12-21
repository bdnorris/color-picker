import { defineStore, acceptHMRUpdate } from "pinia";

export interface PaletteColor {
	id: string;
	color: string;
}

function createPaletteId() {
	return crypto.randomUUID();
}

function withPaletteId(item: Partial<PaletteColor> & { color: string }): PaletteColor {
	return {
		id: item.id || createPaletteId(),
		color: item.color,
	};
}

export const usePaletteStore = defineStore("palette", {
	state: () => ({
		colors: [] as PaletteColor[],
	}),
	actions: {
		addColor(color: string) {
			this.colors.push({ id: createPaletteId(), color });
		},
		removeColor(id: string) {
			this.colors = this.colors.filter((item) => item.id !== id);
		},
	},
	persist: {
		afterHydrate: ({ store }) => {
			store.colors = store.colors.map((item: Partial<PaletteColor> & { color: string }) =>
				withPaletteId(item),
			);
		},
	},
});

if (import.meta.hot) {
	import.meta.hot.accept(acceptHMRUpdate(usePaletteStore, import.meta.hot));
}
