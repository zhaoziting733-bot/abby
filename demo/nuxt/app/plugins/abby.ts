import { abby } from "~/abby";
import { AbbyEventType, HttpService } from "@tryabby/core";
export default defineNuxtPlugin((nuxtApp) => {
  const events = useState<string[]>("events", () => []);
  if (import.meta.client) {
    HttpService.sendData = (event) => {
      events.value.push(
        (event.type === AbbyEventType.PING ? "PING" : "ACT") +
          " " +
          event.data.selectedVariant,
      );
    };
  }
  nuxtApp.vueApp.use(abby, {
    initialData: {
      tests: [{ name: "banner", weights: [1, 0] }],
      flags: [{ name: "offer", value: true }],
      remoteConfig: [{ name: "amount", value: 27 }],
    },
  });
});
