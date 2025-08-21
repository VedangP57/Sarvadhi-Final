async function get(url, resourceName) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Failed to fetch ${resourceName}`);
	return res.json();
}

async function post(url, data, resourceName) {
	const res = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	if (!res.ok) throw new Error(`Failed to add ${resourceName}`);
	return res.json();
}

async function put(url, id, updates, resourceName) {
	const res = await fetch(`${url}/${id}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(updates),
	});
	if (!res.ok) throw new Error(`Failed to update ${resourceName}`);
	return res.json();
}

async function del(url, id, resourceName) {
	const res = await fetch(`${url}/${id}`, { method: "DELETE" });
	if (!res.ok) throw new Error(`Failed to delete ${resourceName}`);
	return id;
}

export const apiService = { get, post, put, delete: del };
