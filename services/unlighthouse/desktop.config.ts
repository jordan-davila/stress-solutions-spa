const bypassSecret = process.env.VERCEL_PROTECTION_BYPASS_SECRET
const extraHeaders = bypassSecret ? { 'x-vercel-protection-bypass': bypassSecret } : {}

export default {
  scanner: {
    device: 'desktop',
    throttle: false,
  },
  lighthouseOptions: {
    formFactor: 'desktop',
    screenEmulation: {
      mobile: false,
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      disabled: false,
    },
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1,
    },
    extraHeaders,
  },
  extraHeaders,
}
