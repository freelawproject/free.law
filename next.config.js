module.exports = {
  trailingSlash: true,
  // Inlined into the server and browser bundles, for date-based UI that has
  // to render the same on both (see components/letterBanner.js).
  env: {
    BUILD_TIME: String(Date.now()),
  },
};
