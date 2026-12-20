// Rediger title/detail her. Publiser som vanlig via main; CI arkiverer endrede temaer.
// Behold key-verdiene. Historikken lagres automatisk på branchen now-history etter vellykket deploy.
// Tintins alder er automatisk og inngår ikke i de fem tidslinjene.
// Lokal historikk: pnpm now:sync. Les scripts/now-history.md for arbeidsflyten.
export const nowItems = [
	{ key: "doing", label: "Driver med", title: "Snart jul og nyttår.", detail: "Hadet 2026 og Bouvet. Hei 2027 og Fremtind. " },
	{ key: "listening", label: "Hører på", title: "Supercycle (Live)", detail: "Twenty One Pilots" },
	{ key: "reading", label: "Leser", title: "Sjarmen med tarmen", detail: "Giulia Enders" },
	{
		key: "watching",
		label: "Ser på",
		title: "Ringenes Herre: Maktens Ringer",
		detail: "Sesong 3",
	},
	{ key: "finished", label: "Sett ferdig", title: "Helt ramme sport" , detail: "Sesong 4" },
	{ key: "tintin", label: "Tintin", title: "", detail: "Litt større for hver dag" },
] as const;
