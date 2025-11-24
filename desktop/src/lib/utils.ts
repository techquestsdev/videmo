import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import axios from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const httpsClient = axios.create({
  baseURL: import.meta.env.VITE_HOST_URL,
});

export function onCloseApp() {
  window.ipcRenderer.send("close-app");
}

export async function fetchUserProfile(clerkId: string) {
  const response = await httpsClient.get(`/auth/${clerkId}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
}

export async function getMediaSources() {
  const displays = await window.ipcRenderer.invoke("getSources");
  const enumerateDevices =
    await window.navigator.mediaDevices.enumerateDevices();

  const audioInputs = enumerateDevices.filter(
    (device) => device.kind === "audioinput"
  );

  const videoInputs = [
    { deviceId: "none", label: "None", kind: "videoinput", groupId: "" },
    ...enumerateDevices.filter(
      (device) => device.kind === "videoinput"
    )
  ];

  return { displays, audioInputs, videoInputs };
}

export async function updateStudioSettings(
  id: string,
  screen: string,
  mic: string,
  camera: string,
  preset: "HD" | "SD"
) {
  const response = await httpsClient.post(
    `/studio/${id}`,
    {
      screen,
      mic,
      camera,
      preset,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}

export function hidePluginWindow(state: boolean) {
  window.ipcRenderer.send("hide-plugin", { state });
}

export function videoRecordingTime(ms: number) {
  const second = Math.floor((ms / 1000) % 60)
    .toString()
    .padStart(2, "0");

  const minute = Math.floor((ms / 1000 / 60) % 60)
    .toString()
    .padStart(2, "0");

  const hour = Math.floor(ms / 1000 / 60 / 60)
    .toString()
    .padStart(2, "0");

  return { length: `${hour}:${minute}:${second}`, minute };
}

// not needed - redundant
// export function resizeWindow(shrink: boolean) {
//   window.ipcRenderer.send("resize-studio", { shrink });
// }

