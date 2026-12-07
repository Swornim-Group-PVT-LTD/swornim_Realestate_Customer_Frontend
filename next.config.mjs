export default {
  reactStrictMode: false,
  images: {
    domains: [
      "localhost",
      "testapi.onlinecollegenotes.com",
      "realestate.swornimgroup.com.np",
    ],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5077",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "testapi.onlinecollegenotes.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "realestate.swornimgroup.com.np",
        pathname: "/**",
      },
    ],
  },
};
