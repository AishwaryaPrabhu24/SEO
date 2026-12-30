const verifiedProfileCreationSites = [
  ["github", "GitHub", "https://github.com/", "Developer and project profile", "Free account; paid plans optional", "Account required; public profile is associated with the account", "Profile is public subject to account and visibility settings"],
  ["disqus", "Disqus", "https://disqus.com/profile/signup/", "Commenting identity and public user profile", "Free account; paid site plans are separate", "Account required", "Profile creation form is available; comments and links follow site policies"],
  ["hashnode", "Hashnode", "https://hashnode.com/", "Developer profile and public blog identity", "Free account; optional paid products", "Account required", "Public creator/blog pages can be published; blog publishing is distinct from profile creation"],
  ["hackaday", "Hackaday.io", "https://hackaday.io/", "Hardware community member and project profile", "Free account", "Account required", "Users can join and document public projects; project publication follows community rules"],
  ["hatena-profile", "Hatena Profile", "https://profile.hatena.ne.jp/", "Public personal profile", "Free Hatena account", "Account required", "Official page describes nickname, introduction, photo, and shared profile details"],
  ["warriorforum", "Warrior Forum", "https://www.warriorforum.com/", "Marketing community member profile", "Free registration; paid marketplace or membership features may apply", "Account required", "Member profiles and forum participation are governed by community rules"],
  ["solo-to", "solo.to", "https://solo.to/", "Public bio page / digital profile", "Free and paid tiers", "Account required to create a page", "Create Account flow and public profile/microsite feature are shown on the official site"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id,
  serialNumber: index + 1,
  name,
  url,
  platformType,
  freeOrPaid,
  registrationRequired,
  publishingStatus,
  externalLinksAllowed: "Profile links depend on platform settings and policies; link attribute not verified",
  month: "Jan-26",
  lastVerified: "2026-12-29",
  verificationStatus: "Verified profile functionality",
}));

const pendingVerificationSites = [
  { url: "https://www.diigo.com", reason: "Current public-profile visibility and its profile creation flow were not confirmed; service is primarily a research/bookmarking tool." },
  { url: "https://issuu.com", reason: "Creator publishing exists, but a profile-creation facility was not separately confirmed in this check." },
  { url: "https://www.laclt.com", reason: "Unrelated community-theatre website; not a general public profile platform." },
  { url: "https://sketchfab.com", reason: "Could not independently open the current profile-creation flow." },
  { url: "https://www.wattpad.com", reason: "Could not independently verify the current public profile flow in this check." },
  { url: "https://www.indiegogo.com", reason: "Campaign creator pages are not treated as a general profile-submission facility." },
  { url: "https://knowyourmeme.com", reason: "Could not verify current public profile creation from the available page response." },
  { url: "https://www.magcloud.com", reason: "Could not independently verify a public profile-creation facility." },
];

const unavailableSites = [];

export { verifiedProfileCreationSites, pendingVerificationSites, unavailableSites };
