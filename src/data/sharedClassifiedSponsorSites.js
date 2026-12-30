const editorUrls = [
  "https://www.freeadstime.org/", "https://www.yookalo.com/", "https://www.findermaster.com/",
  "https://www.wallclassifieds.com/", "https://www.classifiedsfactor.com/", "https://www.h1ad.com/",
  "https://www.advertiseera.com/", "https://www.rectanglead.com", "https://ads.shopolop.com",
  "https://ad.ologames.com", "https://ads.digitalmarketinghints.com", "https://blog.shopolop.com",
  "https://www.ologames.com", "https://blog.freeadstime.org", "https://blog.yookalo.com/",
  "https://articles.h1ad.com", "https://story.wallclassifieds.com", "https://article.classifiedsfactor.com",
  "https://blogs.findermaster.com/", "https://article.advertiseera.com/", "https://www.howcube.com/",
  "https://www.bloggersroad.com", "https://zimtro.com/",
];

export const editorPickSites = editorUrls.map((url, index) => ({
  id: `shared-editor-pick-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName: new URL(url).hostname.replace(/^www\./, ""),
  month: "Dec-25",
  listingType: "Supplied sponsor listing; not a location-platform verification",
  verificationStatus: index === 22 ? "Reachable; sponsor status only" : "Supplied sponsor entry; current location functionality not confirmed",
}));

export const premiumSponsorSites = [
  "https://www.adsthumb.com/", "https://voimeet.com/", "https://www.adniro.com/",
  "https://animead.com/", "https://www.adquickly.com/", "https://www.spotmybusiness.com/",
  "https://adkii.com/",
].map((url, index) => ({
  id: `shared-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName: new URL(url).hostname.replace(/^www\./, ""),
  month: "Premium Sponsored",
  listingType: "Premium Sponsored",
  verificationStatus: "Sponsor label only; not a location-platform verification",
}));
