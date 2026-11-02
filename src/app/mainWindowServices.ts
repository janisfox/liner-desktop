import {
  forgetStorageAnalytics,
  initBackgroundStorageAnalytics,
} from "@/shared/utils/cacheManager";
import { api, initEdgeKey, registerSignOutTask } from "@/shared/api";
import { initClientVisitorSession } from "@/shared/youtube";
import { initSavedTracks } from "@/features/library/saved";
import { initConnectivity } from "@/features/connectivity";
import { lastfmTracker } from "@/features/lastfm/playbackTracker";
import { log } from "@/shared/utils/logger";

export function initMainWindowServices() {
  if (window.linerElectron?.lastfm) {
    lastfmTracker.bind(window.linerElectron.lastfm);
    window.linerElectron.lastfm.onLog?.(({ level, message }) =>
      log(level === "warn" ? "yellow" : "magenta", "lastfm", message),
    );
  }
  initBackgroundStorageAnalytics();
  initClientVisitorSession();
  initConnectivity();
  initSavedTracks();
  initEdgeKey(() => api.fetchEdgeKey());
  registerSignOutTask(forgetStorageAnalytics);
}
