// Reachability notes: successful URLs below were confirmed in the existing
// project's 2026-12-28 checks. URLs that could not be confirmed are in the
// review export; they are not presented as working links.
const verifiedAt = "2026-12-28";

export const januaryEditorPickSites = [
  [1, "https://www.diigo.com/", null, "https://help.diigo.com/how-to-use-firefox-toolbar/bookmarking"],
  [2, "https://raindrop.io/", null, "https://help.raindrop.io/public-page"],
  [3, "https://wakelet.com/", null, "https://wakelet.com/site/personal/for-individuals"],
  [4, "https://www.pearltrees.com/", null, "https://pearltrees-support.zendesk.com/hc/fr/articles/40499911974161-2-2-Envoyer-un-contenu"],
  [5, "https://www.scoop.it/", null, "https://curation.scoop.it/features/"],
  [6, "https://www.are.na/", null, "https://www.are.na/about"],
  [7, "https://www.cosmos.so/", null, "https://help.cosmos.so/en/articles/17508514-saving-and-organizing"],
  [8, "https://savee.com/", null, "https://help.savee.com/getting-started/what-is-savee"],
  [9, "https://www.symbaloo.com/", null, "https://en.help.symbaloo.com/portal/en/kb/articles/different-ways-to-share-a-webmix"],
  [10, "https://papaly.com/", null, "https://papaly.com/help"],
  [23, "https://zimtro.com/", "Dec-25"],
].map(([serialNumber, url, month, capabilityEvidence]) => ({
  id: `january-editor-${serialNumber}`,
  serialNumber,
  url,
  month,
  listingType: month ? "Editor's Pick Sponsor Listing" : "Editor's Pick",
  capabilityEvidence: capabilityEvidence || null,
  verificationStatus: "working",
  verifiedAt,
})).sort((first, second) => first.serialNumber - second.serialNumber);

export const januaryPremiumSponsorSites = [
  [2, "https://voimeet.com/"],
  [3, "https://www.adniro.com/"],
  [4, "https://animead.com/"],
  [5, "https://www.adquickly.com/"],
  [6, "https://www.spotmybusiness.com/"],
  [7, "https://adkii.com/"],
].map(([serialNumber, url]) => ({
  id: `january-premium-${serialNumber}`,
  serialNumber,
  url,
  listingType: "Premium Sponsored",
  verificationStatus: "working",
  verifiedAt,
}));

const originalJanuarySocialBookmarkingSites = [
  [1, "https://bookmarking.info/", "Sponsored"],
  [2, "https://dealsclassified.online", "Sponsored"],
  [3, "https://www.cityclassified.online", "Sponsored"],
  [5, "https://www.goarticles.info/", "Sponsored"],
  [6, "https://seokhazanatools.com", "Sponsored"],
  [7, "https://samaysawara.in", "Sponsored"],
].map(([serialNumber, url, listingType]) => ({
  id: `january-social-${serialNumber}`,
  serialNumber,
  url,
  month: serialNumber <= 7 ? null : "Jan-26",
  listingType,
  category: "Traditional Bookmarking",
  verificationStatus: "working",
  verifiedAt,
}));

// These additional records were individually checked against current platform
// pages and feature-specific documentation. Their evidence links are retained
// so the capability check does not rely on a homepage description.
export const januaryNewlyResearchedSites = [
  ["diigo", "https://www.diigo.com/", "Traditional Bookmarking", "https://help.diigo.com/how-to-use-firefox-toolbar/bookmarking"],
  ["raindrop", "https://raindrop.io/", "Traditional Bookmarking", "https://help.raindrop.io/public-page"],
  ["wakelet", "https://wakelet.com/", "Content Curation", "https://wakelet.com/site/personal/for-individuals"],
  ["pearltrees", "https://www.pearltrees.com/", "Content Curation", "https://pearltrees-support.zendesk.com/hc/fr/articles/40499911974161-2-2-Envoyer-un-contenu"],
  ["scoopit", "https://www.scoop.it/", "Content Curation", "https://curation.scoop.it/features/"],
  ["arena", "https://www.are.na/", "Content Curation", "https://www.are.na/about"],
  ["cosmos", "https://www.cosmos.so/", "Content Curation", "https://help.cosmos.so/en/articles/17508514-saving-and-organizing"],
  ["savee", "https://savee.com/", "Content Curation", "https://help.savee.com/getting-started/what-is-savee"],
  ["symbaloo", "https://www.symbaloo.com/", "Traditional Bookmarking", "https://en.help.symbaloo.com/portal/en/kb/articles/different-ways-to-share-a-webmix"],
  ["papaly", "https://papaly.com/", "Traditional Bookmarking", "https://papaly.com/help"],
  ["startme", "https://start.me/", "Traditional Bookmarking", "https://support.start.me/en/articles/9182869-share-a-page"],
  ["producthunt", "https://www.producthunt.com/", "Community Sharing", "https://help.producthunt.com/en/articles/479557-how-to-post-a-product"],
  ["hackernews", "https://news.ycombinator.com/submit", "Community Sharing", "https://news.ycombinator.com/submit"],
  ["instapaper", "https://www.instapaper.com/", "Traditional Bookmarking", "https://instapaper.com/docs/organize/folders"],
  ["milanote", "https://milanote.com/", "Content Curation", "https://help.milanote.com/en/articles/1015930-milanote-web-clipper-for-chrome"],
  ["padlet", "https://padlet.com/", "Content Curation", "https://padlet.help/l/en/article/9j9aadt8tn-comment-commencer-utiliser-padlet"],
  ["notion", "https://www.notion.com/", "Publishing Platform", "https://www.notion.com/en-gb/help/guides/publish-notion-pages-to-the-web"],
  ["medium", "https://medium.com/", "Publishing Platform", "https://help.medium.com/hc/en-us/articles/225168768-Writing-and-publishing-your-first-story"],
  ["substack", "https://substack.com/", "Publishing Platform", "https://substack.com/features"],
  ["wordpress", "https://wordpress.com/", "Publishing Platform", "https://wordpress.com/support/posts/"],
  ["blogger", "https://www.blogger.com/", "Publishing Platform", "https://www.blogger.com/about/?bpli=1"],
  ["ghost", "https://ghost.org/", "Publishing Platform", "https://ghost.org/help/publishing-content/"],
  ["hashnode", "https://hashnode.com/", "Publishing Platform", "https://townhall.hashnode.com/why-you-should-republish-your-devblog-posts-and-how-to-do-it"],
  ["devto", "https://dev.to/", "Publishing Platform", "https://dev.to/help/writing-editing-scheduling"],
  ["writeas", "https://write.as/", "Publishing Platform", "https://guides.write.as/publicizing/"],
  ["beehiiv", "https://www.beehiiv.com/", "Publishing Platform", "https://www.beehiiv.com/support/article/39454763210903-where-to-find-things-in-the-new-side-panel-menu"],
  ["linkedin", "https://www.linkedin.com/", "Community Sharing", "https://www.linkedin.com/help/linkedin/answer/a525301"],
  ["bluesky", "https://bsky.app/", "Community Sharing", "https://bsky.social/about/blog/10-22-2026-introducing-profile-links"],
  ["mastodon", "https://mastodon.social/", "Community Sharing", "https://docs.joinmastodon.org/user/posting/"],
  ["lobsters", "https://lobste.rs/", "Community Sharing", "https://lobste.rs/about"],
].map(([slug, url, category, capabilityEvidence], index) => ({
  id: "january-researched-" + slug,
  serialNumber: 21 + index,
  url,
  month: null,
  listingType: null,
  category,
  capabilityEvidence,
  verificationStatus: "working",
  verifiedAt,
}));

export const januarySocialBookmarkingSites = [
  ...originalJanuarySocialBookmarkingSites,
  ...januaryNewlyResearchedSites,
];

// These URLs were supplied for the January lists but could not be confirmed
// as reachable. A blocked automated request or temporary failure is not a
// determination that a site is broken.
export const januaryBookmarkingReviewSites = [
  ["editor-pick", 1, "https://www.freeadstime.org/"],
  ["editor-pick", 2, "https://www.yookalo.com/"],
  ["editor-pick", 3, "https://www.findermaster.com/"],
  ["editor-pick", 4, "https://www.wallclassifieds.com/"],
  ["editor-pick", 5, "https://www.classifiedsfactor.com/"],
  ["editor-pick", 6, "https://www.h1ad.com/"],
  ["editor-pick", 7, "https://www.advertiseera.com/"],
  ["editor-pick", 8, "https://www.rectanglead.com"],
  ["editor-pick", 9, "https://ads.shopolop.com"],
  ["editor-pick", 10, "https://ad.ologames.com"],
  ["editor-pick", 11, "https://ads.digitalmarketinghints.com"],
  ["editor-pick", 12, "https://blog.shopolop.com"],
  ["editor-pick", 13, "https://www.ologames.com"],
  ["editor-pick", 14, "https://blog.freeadstime.org"],
  ["editor-pick", 15, "https://blog.yookalo.com/"],
  ["editor-pick", 16, "https://articles.h1ad.com"],
  ["editor-pick", 17, "https://story.wallclassifieds.com"],
  ["editor-pick", 18, "https://article.classifiedsfactor.com"],
  ["editor-pick", 19, "https://blogs.findermaster.com/"],
  ["editor-pick", 20, "https://article.advertiseera.com/"],
  ["editor-pick", 21, "https://www.howcube.com/"],
  ["editor-pick", 22, "https://www.bloggersroad.com"],
  ["premium", 1, "https://www.adsthumb.com/"],
  ["social", 4, "https://bollywoodpasta.com/"],
  ["social", 8, "https://newsmo.samaysawara.in"],
  ["social", 9, "https://goblog.goarticles.info"],
  ["social", 10, "https://seoget.samaysawara.in"],
  ["social", 11, "https://seotraffic.bollywoodpasta.com"],
  ["social", 12, "https://onlineseo.bollywoodpasta.com"],
  ["social", 13, "https://digitalseo.bollywoodpasta.com"],
  ["social", 14, "https://core.seokhazanatools.com"],
  ["social", 15, "https://goweb.goarticles.info"],
  ["social", 16, "https://seoblog.bollywoodpasta.com"],
  ["social", 17, "https://star.dealsclassified.online"],
  ["social", 18, "https://seoweb.bollywoodpasta.com"],
  ["social", 19, "https://directory.bollywoodpasta.com/"],
  ["social", 20, "https://buzz.cityclassified.online"],
].map(([section, serialNumber, url]) => ({
  section,
  serialNumber,
  url,
  verificationStatus: "unverified",
  reason: "Reachability could not be confirmed. Review this URL before publishing it.",
}));
