
import { io } from "socket.io-client";
import backendUrl from "./backendUrl";

const socket = io(backendUrl.origin + backendUrl.pathname, {
  withCredentials: true,
  transports: ["polling"],
  upgrade: false,
});

export default socket
