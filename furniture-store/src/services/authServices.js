const BASE_URL = import.meta.env.VITE_BASE_URL;

async function parseResponse(res) {
  const contentType = res.headers.get("content-type") || "";
  const rawBody = await res.text();

  let payload = {};
  if (rawBody) {
    payload = contentType.includes("application/json")
      ? JSON.parse(rawBody)
      : { message: rawBody };
  }

  if (!res.ok) {
    const validationMessage = Array.isArray(payload.errors)
      ? payload.errors.map((error) => error.message).join(", ")
      : "";

    const error = new Error(
      validationMessage || payload.message || `Request failed with status ${res.status}`
    );
    error.status = res.status;
    error.payload = payload;
    throw error;
  }

  return payload;
}

async function request(path, options = {}) {
  if (!BASE_URL) {
    throw new Error("VITE_BASE_URL is missing. Check your frontend .env file.");
  }

  const token = localStorage.getItem("accessToken");
  const headers = {
    ...(options.headers || {}),
  };

  if (options.auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });
  return parseResponse(res);
}

export const authService = {
  register: async (data) =>
    request("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  verifyEmail: async (token) => request(`/auth/verify-email?token=${token}`),

  resendVerification: async (email) =>
    request("/auth/resend-verification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }),

  login: async (data) =>
    request("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  forgotPassword: async (email) =>
    request("/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }),

  resetPassword: async (token, password) =>
    request("/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    }),

  sendTwoFactorCode: async (userId) =>
    request("/auth/2fa/send-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId }),
    }),

  verifyTwoFactor: async (twoFactorToken, code) =>
    request("/auth/2fa/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        two_factor_token: twoFactorToken,
        code,
      }),
    }),

  changePassword: async (currentPassword, newPassword) =>
    request("/auth/change-password", {
      method: "POST",
      auth: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    }),
};
