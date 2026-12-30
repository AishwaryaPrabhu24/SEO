const verifiedPodcastSubmissionSites = [
  ["soundcloud", "SoundCloud", "https://soundcloud.com/", "Podcast hosting, audio upload, and RSS distribution", "Free account; upload limits and paid tiers apply", "Yes; account and email confirmation", "Creator uploads tracks, configures podcast RSS, and publishes publicly"],
  ["podbean", "Podbean", "https://www.podbean.com/site/submitPodcast", "Podcast hosting and RSS directory submission", "Directory submission free; hosting plans vary", "Yes; free account; ownership verification may be required", "RSS feed submission; free-plan account verification is required for directory listing"],
  ["hubhopper", "Hubhopper", "https://hubhopper.com/", "Podcast hosting and distribution", "Free trial and paid services; current ongoing free limits not confirmed", "Yes; creator account", "Host and distribute a show through creator dashboard; platform terms apply"],
  ["amazon-music", "Amazon Music for Podcasters", "https://podcasters.amazon.com/submit-rss", "RSS feed directory submission", "No listing fee stated in the submission guidance", "Amazon account; valid RSS email required", "Submit RSS feed; content agreement and review; allow up to one week"],
  ["iheart", "iHeart Podcasts", "https://podcasters.iheart.com/add-podcast/", "RSS feed directory submission", "No submission fee stated", "iHeart account; supported regions only", "RSS submission and platform review; currently supported regions listed by iHeart"],
  ["spreaker", "Spreaker", "https://www.spreaker.com/", "Podcast hosting, publishing, and distribution", "Free entry tier and paid plans; current limits vary", "Yes; creator account", "Creator dashboard supports podcast publishing; account and content review apply"],
  ["ivoox", "iVoox", "https://www.ivoox.com/", "Podcast/audio publishing and distribution", "Free and paid features vary", "Yes; creator account", "Creator upload/publishing tools; visibility and monetization terms vary"],
  ["blubrry", "Blubrry", "https://blubrry.com/", "Podcast hosting and RSS distribution", "Hosting is paid; starts at a listed monthly plan", "Yes; account", "Host and publish a podcast; paid hosting plan required for hosting"],
  ["apple-podcasts", "Apple Podcasts Connect", "https://podcastsconnect.apple.com/", "Official podcast RSS submission and directory listing", "No submission fee; paid subscriptions are optional", "Apple Account and show ownership/RSS access", "RSS validation and editorial review required before listing"],
  ["spotify-creators", "Spotify for Creators", "https://creators.spotify.com/", "Podcast hosting or RSS show submission/distribution", "Free creator tools; paid monetization options vary", "Spotify account and show ownership", "Submit or manage show through creator tools; availability varies by region and host"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id, serialNumber: index + 1, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus,
  externalLinksAllowed: "Not confirmed; use only relevant show links", month: index < 8 ? "Jan-26" : "Dec-26", lastVerified: "2026-12-29", verificationStatus: "Verified",
}));

export { verifiedPodcastSubmissionSites };
