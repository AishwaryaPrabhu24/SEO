import { articleSubmissionSites } from "./articleSubmissionSites.js";

const verificationDate = "2026-12-28";

// Only the one Editor's Pick URL that was reachable is retained here. It is a
// classifieds marketplace, so it is not counted as an article platform.
export const editorPickSites = [
  {
    id: "instant-article-editor-zimtro",
    serialNumber: 1,
    url: "https://zimtro.com/",
    month: "Dec-25",
    listingType: "Editor's Pick Sponsor Listing",
    verificationStatus: "Reachable; classifieds marketplace, not an article platform",
    verificationDate,
  },
];

// These are reachable supplied sponsor URLs. Their supplied sponsor label is
// not evidence that they accept articles or provide instant article approval.
export const premiumSponsorSites = [
  ["adsthumb", "https://www.adsthumb.com/"],
  ["voimeet", "https://voimeet.com/"],
  ["adniro", "https://www.adniro.com/"],
  ["animead", "https://animead.com/"],
  ["adquickly", "https://www.adquickly.com/"],
  ["spotmybusiness", "https://www.spotmybusiness.com/"],
  ["adkii", "https://adkii.com/"],
].map(([id, url], index) => ({
  id: `instant-article-premium-${id}`,
  serialNumber: index + 1,
  url,
  listingType: "Premium Sponsored",
  verificationStatus: "Reachable; not counted as an article publishing platform",
  verificationDate,
}));

const suppliedInstantPublisherIds = new Set([
  "article-medium",
  "article-tumblr",
]);

const suppliedInstantPublishers = articleSubmissionSites
  .filter((site) => suppliedInstantPublisherIds.has(site.id))
  .map((site, index) => ({
    ...site,
    serialNumber: index + 1,
    approvalType: "Self-publishing workflow; no pre-publication editorial review stated",
    submissionCost: "Free publishing account; optional paid features may apply",
    linkPolicy: "Platform rules apply; link attribute not verified",
    verificationStatus: "Official publishing instructions confirmed",
  }));

const additionalInstantPublishers = [
  {
    id: "instant-article-wordpress",
    url: "https://wordpress.com/",
    verificationSource: "https://wordpress.com/support/posts/",
    platformType: "Blog publishing platform",
    approvalType: "Author publishes from their own site; no editorial pre-review stated",
    registrationRequired: "WordPress.com account and site",
    submissionCost: "Free plan available; paid plans also offered",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-blogger",
    url: "https://www.blogger.com/",
    verificationSource: "https://support.google.com/blogger/answer/154172?hl=en",
    platformType: "Blog publishing platform",
    approvalType: "Blog owner publishes posts; no editorial pre-review stated",
    registrationRequired: "Google account and blog",
    submissionCost: "Free",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-linkedin",
    url: "https://www.linkedin.com/",
    verificationSource: "https://www.linkedin.com/help/linkedin/answer/a522427",
    platformType: "Professional publishing platform",
    approvalType: "Member or authorized Page admin publishes; no editorial pre-review stated",
    registrationRequired: "LinkedIn account; Page publishing requires admin access",
    submissionCost: "Free publishing feature",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-substack",
    url: "https://substack.com/",
    verificationSource: "https://substack.com/features",
    platformType: "Newsletter and article publishing platform",
    approvalType: "Publisher posts through its own publication; no editorial pre-review stated",
    registrationRequired: "Substack account and publication",
    submissionCost: "Free to publish; paid subscriptions are optional",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-devto",
    url: "https://dev.to/",
    verificationSource: "https://dev.to/help/writing-editing-scheduling",
    platformType: "Developer article community",
    approvalType: "Member publishing workflow; community moderation may apply",
    registrationRequired: "DEV account",
    submissionCost: "Free",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-hashnode",
    url: "https://hashnode.com/",
    verificationSource: "https://raw.githubusercontent.com/Hashnode/support/main/docs/write-an-article.md",
    platformType: "Developer blogging platform",
    approvalType: "Author publishes from an account/blog; no editorial pre-review stated",
    registrationRequired: "Hashnode account and publication/blog",
    submissionCost: "Free publishing account; optional paid services may apply",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-beehiiv",
    url: "https://www.beehiiv.com/",
    verificationSource: "https://www.beehiiv.com/blog/website-builder-for-blogs",
    platformType: "Newsletter and blog publishing platform",
    approvalType: "Publisher creates and publishes posts from its own publication",
    registrationRequired: "beehiiv account and publication",
    submissionCost: "Free plan available; paid plans also offered",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
  {
    id: "instant-article-ghost",
    url: "https://ghost.org/",
    verificationSource: "https://ghost.org/help/publishing-content/",
    platformType: "Blog and publication CMS",
    approvalType: "Publication owner or authorized author publishes posts",
    registrationRequired: "Ghost publication/site",
    submissionCost: "Free open-source self-hosting; hosted plans are paid",
    linkPolicy: "Platform rules apply; link attribute not verified",
  },
].map((site, index) => ({
  ...site,
  serialNumber: suppliedInstantPublishers.length + index + 1,
  month: "Checked Dec-26",
  verificationDate,
  verificationStatus: "Official publishing workflow confirmed",
}));

export const verifiedInstantApprovalSites = [
  ...suppliedInstantPublishers,
  ...additionalInstantPublishers,
];

export const manualApprovalSites = articleSubmissionSites
  .filter((site) => ["article-selfgrowth", "article-sooperarticles"].includes(site.id))
  .map((site, index) => ({
    ...site,
    id: `manual-article-${site.id}`,
    serialNumber: index + 1,
    approvalType: "Manual contributor/editor review required",
    submissionCost: site.id === "article-sooperarticles" ? "Free account" : "Contributor account; current fee not stated",
    linkPolicy: "Platform rules apply; link attribute not verified",
    verificationStatus: "Manual review confirmed from current contributor instructions",
  }));

// These candidates are tracked separately and never rendered as verified
// instant-approval URLs. Their immediate-publishing status could not be proven.
export const pendingVerificationSites = [
  {
    id: "pending-article-amazines",
    url: "https://www.amazines.com/",
    reason: "The website and current submission workflow could not be confirmed.",
  },
  {
    id: "pending-article-articleside",
    url: "https://articleside.com/",
    reason: "The site returned an automated verification challenge; publishing and approval flow were not confirmed.",
  },
  {
    id: "pending-article-articlebiz",
    url: "https://articlebiz.com/",
    reason: "An article form is available, but immediate publication versus review is not stated.",
  },
  {
    id: "pending-article-niadd",
    url: "https://www.niadd.com/",
    reason: "The website and a suitable article submission workflow could not be confirmed.",
  },
  {
    id: "pending-article-click4r",
    url: "https://click4r.com/",
    reason: "The website and a current article publishing workflow could not be confirmed.",
  },
];

export const unavailableSites = [
  {
    id: "irrelevant-article-justpaste",
    url: "https://justpaste.it/",
    reason: "Paste-and-share service, not a confirmed article publishing platform.",
  },
  {
    id: "irrelevant-article-anotepad",
    url: "https://anotepad.com/",
    reason: "Online note-taking service, not an article submission platform.",
  },
  {
    id: "irrelevant-article-diigo",
    url: "https://www.diigo.com/",
    reason: "Bookmarking and research service, not an article publishing platform.",
  },
];
