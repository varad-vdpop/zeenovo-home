/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "zeenovo-home",
      home: "aws",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: input?.stage === "production",
      providers: { aws: { region: "ca-central-1" } },
    };
  },
  async run() {
    const { accountId } = aws.getCallerIdentityOutput({});
    $transform(aws.iam.Role, (role) => {
      role.permissionsBoundary = $interpolate`arn:aws:iam::${accountId}:policy/zeenovo-home-boundary`;
    });

    const vpc = new sst.aws.Vpc("Network", { nat: "ec2", bastion: true });
    const database = new sst.aws.Postgres("Database", { vpc });
    const media = new sst.aws.Bucket("Media", { access: "cloudfront" });
    const mediaCdn = new sst.aws.Router("MediaCdn");
    mediaCdn.routeBucket("/", media);
    const payloadSecret = new sst.Secret("PayloadSecret");
    const emailFrom = new sst.Secret("EmailFrom", "");

    const databaseUrl = $resolve([database.username, database.password, database.host, database.port, database.database]).apply(
      ([user, password, host, port, name]) =>
        `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${name}?uselibpqcompat=true&sslmode=require`,
    );

    const site = new sst.aws.Nextjs("Site", {
      vpc,
      link: [media],
      server: { memory: "1536 MB" },
      permissions: [{ actions: ["ses:SendEmail"], resources: ["*"] }],
      environment: {
        DATABASE_URL: databaseUrl,
        PAYLOAD_SECRET: payloadSecret.value,
        MEDIA_BUCKET: media.name,
        MEDIA_URL: mediaCdn.url,
        MEDIA_UPLOAD_ORIGIN: $interpolate`https://${media.nodes.bucket.bucketRegionalDomainName}`,
        EMAIL_FROM: emailFrom.value,
      },
    });

    return { url: site.url };
  },
});
