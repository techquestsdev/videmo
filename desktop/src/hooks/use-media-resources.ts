import { getMediaSources } from "@/lib/utils";
import { useReducer } from "react";

export type SourceDeviceStateProps = {
  displays?: {
    appIcon: null;
    id: string;
    name: string;
    thumbnail: unknown[];
  }[];
  audioInputs?: {
    deviceId: string;
    kind: string;
    label: string;
    groupId: string;
  }[];
  videoInputs?: {
    deviceId: string;
    kind: string;
    label: string;
    groupId: string;
  }[];
  error?: string | null;
  isPending?: boolean;
};

type DisplayDeviceActionProps = {
  type: "GET_DEVICE";
  payload: SourceDeviceStateProps;
};

export function useMediaResources() {
  const [state, action] = useReducer(
    (state: SourceDeviceStateProps, action: DisplayDeviceActionProps) => {
      switch (action.type) {
        case "GET_DEVICE":
          return { ...state, ...action.payload };
        default:
          return state;
      }
    },
    {
      displays: [],
      audioInputs: [],
      videoInputs: [],
      error: null,
      isPending: false,
    }
  );

  const fetchMediaResources = async () => {
    try {
      action({ type: "GET_DEVICE", payload: { isPending: true, error: null } });

      const sources = await getMediaSources();

      action({
        type: "GET_DEVICE",
        payload: {
          displays: sources.displays,
          audioInputs: sources.audioInputs,
          videoInputs: sources.videoInputs,
          isPending: false,
        },
      });

      return sources; // Ensures `fetchMediaResources()` is awaitable
    } catch (error) {
      action({
        type: "GET_DEVICE",
        payload: {
          error: "Failed to fetch media resources",
        },
      });
    }
  };

  return { state, fetchMediaResources };
}
