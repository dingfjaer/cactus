const figures = new Set("dog mushroom bird aubergine mango carrot pak-choi chilli poo".split(" "));
export default {
	async fetch(req, env) {
		const origin = req.headers.get("Origin");
		const url = new URL(req.url);
		if (
			url.pathname !== "/stickers" ||
			![
				"https://dingchen.no",
				"https://www.dingchen.no",
				"http://127.0.0.1:4387",
				"http://localhost:4387",
			].includes(origin)
		)
			return new Response(null, { status: 403 });
		const headers = {
			"Access-Control-Allow-Origin": origin,
			"Access-Control-Allow-Methods": "GET, POST",
			"Access-Control-Allow-Headers": "Content-Type",
			"Access-Control-Max-Age": "3600",
			"Cache-Control": "no-store",
			Vary: "Origin",
		};
		const fail = (status) => new Response(null, { status, headers });
		if (req.method === "OPTIONS") return fail(204);
		if (req.method === "GET") {
			const after = Number(url.searchParams.get("after"));
			if (!Number.isSafeInteger(after) || after < 0) return fail(400);
			const { results } = await env.DB.prepare(
				"SELECT seq,id,x,y,angle FROM stickers WHERE seq > ? ORDER BY seq LIMIT 500",
			)
				.bind(after)
				.all();
			return Response.json(results, { headers });
		}
		if (req.method !== "POST") return fail(405);
		if (
			!req.headers.get("content-type")?.startsWith("application/json") ||
			!(Number(req.headers.get("content-length") ?? Infinity) <= 256)
		)
			return fail(400);
		if (!(await env.LIMIT.limit({ key: req.headers.get("CF-Connecting-IP") || "unknown" })).success)
			return fail(429);
		const data = await req.json().catch(() => null);
		if (
			!figures.has(data?.id) ||
			![data.x, data.y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1) ||
			!Number.isInteger(data.angle) ||
			Math.abs(data.angle) > 8
		)
			return fail(400);
		const { id, x, y, angle } = data;
		const result = await env.DB.prepare(
			"INSERT INTO stickers(id,x,y,angle) VALUES(?,?,?,?) RETURNING seq,id,x,y,angle",
		)
			.bind(id, x, y, angle)
			.first();
		return Response.json(result, { headers, status: 201 });
	},
};
