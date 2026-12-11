const { getAdapterManager } = require('../../../legacy-registry/adapter-manager');

/**
 * Get an email adapter instance
 *
 * @param {string} [feature] - Optional feature name for feature-specific adapter (e.g., 'transactional', 'bulk')
 * @returns {Object} Email adapter instance
 */
function getEmailAdapter(feature) {
  let adapterName = 'email';

  if (feature) {
    adapterName += `:${feature}`;
  }

  // Resolved lazily: the legacy registry only holds the adapter manager once boot has registered it.
  return getAdapterManager().getAdapter(adapterName);
}

module.exports = {
  getEmailAdapter,
};
