// Rediger title/detail her. Publiser som vanlig via main; CI arkiverer endrede temaer.
// Behold key-verdiene. Historikken lagres automatisk på branchen now-history etter vellykket deploy.
// Tintins alder er automatisk og inngår ikke i de fem tidslinjene.
// Lokal historikk: pnpm now:sync. Les scripts/now-history.md for arbeidsflyten.
export const nowItems = [
	{ key: "doing", label: "Driver med", title: "Snart jul og nyttår.", detail: "Hadet 2026 og Bouvet. Hei 2027 og Fremtind. " },
	{ key: "listening", label: "Hører på", title: "Favorittlåtene mine i 2026", detail: "Spotify Wrapped 2026" },
	{ key: "reading", label: "Leser", title: "Human kind: A hopeful history", detail: "Rutger Bregman" },
	{
		key: "watching",
		label: "Ser på",
		title: "Kompani Lauritzen: Tropp 5 – Blodsbånd",
		detail: "Helt ramme sporter, sesong 4",
	},
	{ key: "finished", label: "Sett ferdig", title: "Slow Horses" , detail: "Sesong 6" },
	{ key: "tintin", label: "Tintin", title: "", detail: "Litt større for hver dag" },
] as const;
