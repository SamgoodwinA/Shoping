export async function fetchServer(url) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("Cannot fetch data from server");

    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
