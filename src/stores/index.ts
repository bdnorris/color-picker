import { defineStore } from "#q-app";
import { createPinia } from "pinia";
import { createPersistedState } from "pinia-plugin-persistedstate";

const persistedStorage = {
	getItem(key: string) {
		if (typeof window === "undefined") {
			return null;
		}
		return window.localStorage.getItem(key);
	},
	setItem(key: string, value: string) {
		if (typeof window === "undefined") {
			return;
		}
		window.localStorage.setItem(key, value);
	},
};

/*
 * When adding new properties to stores, you should also
 * extend the `PiniaCustomProperties` interface.
 * @see https://pinia.vuejs.org/core-concepts/plugins.html#typing-new-store-properties
 */
declare module "pinia" {
	// eslint-disable-next-line @typescript-eslint/no-empty-object-type
	export interface PiniaCustomProperties {
		// add your custom properties here, if any
	}
}

/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Store instance.
 */

export default defineStore((/* { ssrContext } */) => {
	const pinia = createPinia();
	pinia.use(createPersistedState({ storage: persistedStorage }));
	// You can add Pinia plugins here
	// pinia.use(SomePiniaPlugin)

	return pinia;
});
