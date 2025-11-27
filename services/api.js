// api.js

// 👉 Adresse du backend (change selon ton réseau)
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://172.20.10.5:3000";

// Wrapper fetch
async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;

  try {
    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });

    const text = await res.text();
    let data;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!res.ok) {
      // ⚠ Erreur API claire
      throw {
        message: data?.message || "Erreur réseau",
        status: res.status,
        data: data,
      };
    }

    return {
      data,
      status: res.status,
    };
  } catch (error) {
    // ⚠ Erreur fetch (serveur éteint, URL mauvaise, etc.)
    throw {
      message: error.message || "Impossible de contacter le serveur",
      status: error.status || 0,
      data: error.data || null,
    };
  }
}

// Export API
export const api = {
  get: (path) =>
    request(path, {
      method: "GET",
    }),

  post: (path, body) =>
    request(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: (path, body) =>
    request(path, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: (path) =>
    request(path, {
      method: "DELETE",
    }),
};
