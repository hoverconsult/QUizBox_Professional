window.QUIZBOX_CONFIG = Object.freeze({
  apiBaseUrl: ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? window.location.origin
    : "https://script.google.com/macros/s/AKfycbyBly_r-8KmbbB97oaUANBjBOAedps9sdfXJ6UAxT8u6tMSNk967tqV1bltYo6yE7HI4w/exec",
  apiTimeoutMs: 8000,
  environment: "development"
});
