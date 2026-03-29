const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("restrobase_token");
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export async function loginAdmin(
  username: string,
  password: string
): Promise<void> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Login failed");
  }

  const data = await res.json();
  localStorage.setItem("restrobase_token", data.token);
}

export function logoutAdmin(): void {
  localStorage.removeItem("restrobase_token");
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}

// ─── Content ─────────────────────────────────────────────────────────────────

export async function getContent(): Promise<void> {
  const res = await fetch(`${API_URL}/content`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch content");
  }

  return res.json();
}

export async function updateContent(body: object): Promise<void> {
  const res = await fetch(`${API_URL}/content`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to update content");
  }

  return res.json();
}

// ─── Leads ───────────────────────────────────────────────────────────────────

export async function getLeads(): Promise<void> {
  const res = await fetch(`${API_URL}/leads`, {
    headers: authHeaders(),
    cache: "no-store",
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to fetch leads");
  }

  return res.json();
}

// ─── Upload ──────────────────────────────────────────────────────────────────

export async function uploadImage(file: File): Promise<string> {
  const token = getToken();

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message ?? "Failed to upload image");
  }

  const data = await res.json();
  return data.url;
}