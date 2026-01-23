export async function fetchProducts() {
  try {
    const res = await fetch(process.env.API_URL, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${process.env.API_URL}/categories`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchData(endpoint, options = {}) {
  try {
    const res = await fetch(`${process.env.API_URL}${endpoint}`, {
      cache: "no-store",
      ...options,
    });

    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText}`);
      return null;
    }

    const text = await res.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Fetch Service Error:", error);
    return null;
  }
}
