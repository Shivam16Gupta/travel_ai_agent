export default () => ({
  ai: {
    provider: process.env.AI_PROVIDER || 'dummy',
    model: process.env.AI_MODEL || 'dummy-model',
  },
});
