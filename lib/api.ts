import fetchHandler from "./handlers/fetch";

const API_BASE_URL: string = `${
  process.env.NEXT_PUBLIC_DOMAIN_NAME || "http://localhost:3000"
}/api`;

const api = {
  auth: {
    signInCredentials: (requestPayload: Credentials) =>
      fetchHandler<{ id: string; email: string; username: string }>(
        `${API_BASE_URL}/sign-in`,
        { method: "POST", requestPayload }
      )
  }
};

export default api;
