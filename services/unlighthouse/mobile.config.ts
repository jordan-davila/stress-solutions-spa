const bypassSecret = process.env.VERCEL_PROTECTION_BYPASS_SECRET
const extraHeaders = bypassSecret ? { 'x-vercel-protection-bypass': bypassSecret } : {}

export default {
  scanner: {
    device: 'mobile',
    throttle: true,
  },
  lighthouseOptions: {
    formFactor: 'mobile',
    screenEmulation: {
      mobile: true,
      width: 360,
      height: 640,
      deviceScaleFactor: 2.625,
      disabled: false,
    },
    extraHeaders,
  },
  extraHeaders,
}
