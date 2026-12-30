const verifiedWeb2Sites = [
  ["wordpress", "WordPress.com", "https://wordpress.com/", "Blog and website publishing", "Free plan; paid upgrades", "Yes; WordPress account", "Publish after author chooses public visibility; content policies apply", "Public post links are supported; exact link attributes vary"],
  ["weebly", "Weebly", "https://www.weebly.com/in", "Website and page builder", "Free plan; paid upgrades", "Yes; account", "Owner publishes site; free Weebly URL available", "Site links supported; attributes not checked"],
  ["yola", "Yola", "https://www.yola.com/", "Website and page builder", "Free plan and paid plans", "Yes; account", "Owner publishes site; plan features vary", "Site links supported; attributes not checked"],
  ["google-sites", "Google Sites", "https://sites.google.com/", "Website and page publishing", "No separate charge confirmed for standard Google account", "Yes; Google account", "Owner publishes and sets public/restricted access", "Site links supported; attributes not checked"],
  ["strikingly", "Strikingly", "https://www.strikingly.com/", "Website and page builder", "Free plan; paid upgrades", "Yes; account", "Owner can publish on free plan; feature limits apply", "Site links supported; attributes not checked"],
  ["medium", "Medium", "https://medium.com/", "Article and blog publishing", "Free account; paid membership is separate", "Yes; Medium account", "Author publishes; platform distribution and quality rules apply", "Links can be added in stories; attributes not checked"],
  ["wikidot", "Wikidot", "https://www.wikidot.com/", "Wiki and community website publishing", "Free and paid plans", "Yes; username, email, password", "Account holder creates a wiki; public access is configurable", "Wiki links supported; attributes not checked"],
  ["pbase", "PBase", "https://pbase.com/", "Public photo galleries and user content", "Trial account; current paid terms not checked", "Yes; account", "Members can upload photos and publish galleries", "Gallery links supported; attributes not checked"],
  ["substack", "Substack", "https://substack.com/", "Public posts, newsletters, and creator publications", "Free publishing; paid subscriptions optional", "Yes; account", "Author publishes to a public profile/publication; private mode is available", "Links in posts; attributes not checked"],
  ["wix", "Wix", "https://www.wix.com/", "Website and blog builder", "Free hosted site; paid plans for custom domain/features", "Yes; account", "Owner publishes to a free Wix URL or a connected domain", "Site links supported; attributes not checked"],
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

export { verifiedWeb2Sites };
