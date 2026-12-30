export default {
  devIndicators: false,
  output: process.env.NEXT_STANDALONE === '1' ? 'standalone' : undefined,
  turbopack: { root: import.meta.dirname },
  agentRules: false,
  experimental: { agentUpgrade: false },
};
