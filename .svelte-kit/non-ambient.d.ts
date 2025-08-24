
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/delete-submission" | "/api/get-submissions" | "/api/login" | "/api/submit-form" | "/api/update-submission" | "/data" | "/form";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/api": Record<string, never>;
			"/api/delete-submission": Record<string, never>;
			"/api/get-submissions": Record<string, never>;
			"/api/login": Record<string, never>;
			"/api/submit-form": Record<string, never>;
			"/api/update-submission": Record<string, never>;
			"/data": Record<string, never>;
			"/form": Record<string, never>
		};
		Pathname(): "/" | "/api" | "/api/" | "/api/delete-submission" | "/api/delete-submission/" | "/api/get-submissions" | "/api/get-submissions/" | "/api/login" | "/api/login/" | "/api/submit-form" | "/api/submit-form/" | "/api/update-submission" | "/api/update-submission/" | "/data" | "/data/" | "/form" | "/form/";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/icons/icon-192x192.png" | "/icons/icon-192x192.svg" | "/icons/icon-512x512.svg" | "/manifest.json" | "/sw.js" | string & {};
	}
}