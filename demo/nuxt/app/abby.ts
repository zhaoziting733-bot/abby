import { createAbby } from "@tryabby/vue";
export const abby = createAbby({
  projectId: "nuxt-after-review-24",
  apiUrl: "http://127.0.0.1:1/",
  environments: ["test"],
  currentEnvironment: "test",
  tests: { banner: { variants: ["A", "B"] } },
  flags: ["offer"],
  remoteConfig: { amount: "Number" },
  cookies: { disableByDefault: false },
  fetch: async () => {
    throw new Error("Unexpected external request");
  },
});
