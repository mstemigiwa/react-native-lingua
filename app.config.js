// Extends app.json with the PostHog + Stream settings read from the environment.
// Only public values go here: the Stream secret stays on the server.
export default ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    posthogProjectToken: process.env.POSTHOG_PROJECT_TOKEN,
    posthogHost: process.env.POSTHOG_HOST,
    streamApiKey: process.env.STREAM_API_KEY,
  },
});
