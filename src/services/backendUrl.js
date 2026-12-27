const configuredBackendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const backendUrl = new URL(configuredBackendUrl);

// VITE_BACKEND_URL is also used as the API base in some deployments and may
// include /api. Socket.IO and PeerJS are mounted at the server root.
if (backendUrl.pathname.replace(/\/$/, "").endsWith("/api")) {
  backendUrl.pathname = backendUrl.pathname.replace(/\/api\/?$/, "");
}

backendUrl.pathname = backendUrl.pathname.replace(/\/$/, "");
backendUrl.search = "";
backendUrl.hash = "";

export default backendUrl;
