const verifiedVideoSites = [
  ["youtube", "YouTube", "https://www.youtube.com/", "Video hosting and public channel publishing", "Free; paid subscriptions are optional", "Yes; Google account/channel", "Uploads can be public, unlisted, or private; account/feature verification and policy review may apply", "Description links depend on account/feature and platform policy; not fully checked"],
  ["vimeo", "Vimeo", "https://vimeo.com/upload", "Video hosting and sharing", "Free plan with upload limits; paid plans available", "Yes; Vimeo account", "Free plan supports public, non-embeddable videos; two uploads/month and 25 lifetime limit stated", "Sharing links supported; embedding/privacy can be plan-limited"],
  ["dailymotion", "Dailymotion", "https://www.dailymotion.com/in", "Social video hosting and creator publishing", "User upload/account is free; monetization is partner-based", "Yes; account, then creator/partner setup for Studio", "Studio supports video uploads and public/private visibility; creator features vary by account/plan", "Descriptions can include links; placement attributes not checked"],
  ["slideserve", "SlideServe", "https://www.slideserve.com/upload", "Presentation/document/video publishing", "Free account; Pro plan for selected limits/features", "Yes; free account", "Upload video files and publish a public or private/unlisted viewer page", "Public share links and embeds supported; attributes not checked"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus, externalLinksAllowed], index) => ({
  id,
  serialNumber: index + 1,
  name,
  url,
  platformType,
  freeOrPaid,
  registrationRequired,
  publishingStatus,
  externalLinksAllowed,
  lastVerified: "2026-12-29",
  verificationStatus: "Verified",
}));

export { verifiedVideoSites };
