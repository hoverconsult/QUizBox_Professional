window.QUIZBOX_CONFIG = Object.freeze({
  apiBaseUrl: ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? window.location.origin
    : "",
  apiTimeoutMs: 8000,
  environment: "development"
});
