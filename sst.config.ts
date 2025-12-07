// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "legani-web-app",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    new sst.aws.Nextjs("MyWeb", {
      domain: {
        name: "www.legani.com",
        dns: false,
        cert: "arn:aws:acm:us-east-1:376129860222:certificate/304fc94f-3068-436e-91c2-a05a62da3b23",
      }
    });
  },
});


