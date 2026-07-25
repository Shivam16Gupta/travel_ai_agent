export default () => ({
  app: {
    name: process.env.APP_NAME || 'travel-agent-backend',
    port: Number(process.env.PORT || 3000),
    env: process.env.NODE_ENV || 'development',
  },
});
