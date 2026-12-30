import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites as suppliedPremiumSponsorSites,
} from "./canadaClassifiedSites.js";

const verificationDate = "2026-12-29";
const makeSite = (site, serialNumber, month = "Dec-26") => ({
  id: `france-classified-${serialNumber}`,
  serialNumber,
  month,
  registrationRequired: "Unknown",
  verificationStatus: "Verified",
  verificationDate,
  ...site,
});

export { editorPickSites, pendingEditorPickSites };
export const premiumSponsorSites = suppliedPremiumSponsorSites.map((site, index) => ({
  ...site,
  id: `france-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  month: "Dec-25",
  verificationDate,
}));

const supplied = [
  { url: "https://www.locanto.fr/", websiteName: "Locanto France", category: "General France Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Automated content checks; moderation rules apply" },
  { url: "https://france.global-free-classified-ads.com/", websiteName: "Global Free Classified Ads France", category: "General France Classifieds", submissionType: "Free", registrationRequired: "Unknown", month: "Jan-26", approvalType: "Publication process shown; approval timing not confirmed" },
  { url: "https://www.expatriates.com/", websiteName: "Expatriates.com France", category: "France Expat Classifieds", submissionType: "Free", registrationRequired: "Unknown", month: "Jan-26", approvalType: "Posting available; account and review details not confirmed" },
  { url: "https://www.euroclassifiedads.com/", websiteName: "Euro Classified Ads", category: "European Classifieds Supporting France", submissionType: "Free", registrationRequired: "No", month: "Jan-26", approvalType: "Free ad submission; country and city selection available" },
];

const additional = [
  { url: "https://www.leboncoin.fr/", websiteName: "leboncoin", category: "General France Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Some categories or options may be paid; platform checks apply" },
  { url: "https://www.paruvendu.fr/", websiteName: "ParuVendu", category: "French Buy and Sell Marketplace", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Private listings free; professional offers separate" },
  { url: "https://www.vivastreet.com/", websiteName: "Vivastreet France", category: "French Local Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Some categories are paid; account required to publish" },
  { url: "https://petitannonces.fr/", websiteName: "Petit Annonces", category: "French Local Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Moderation before publication; professional options may be paid" },
  { url: "https://bonneannonce.fr/", websiteName: "BonneAnnonce.fr", category: "French Buy and Sell Marketplace", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Professional and promotion packages are paid" },
  { url: "https://trocly.fr/", websiteName: "Trocly", category: "French Buy and Sell Marketplace", submissionType: "Free", registrationRequired: "Yes", approvalType: "Platform rules apply; paid promotion is optional" },
  { url: "https://www.jannonce-gratuitement.com/", websiteName: "J'Annonce Gratuitement", category: "General France Classifieds", submissionType: "Free", registrationRequired: "Unknown", approvalType: "Submissions are reviewed before publication" },
];

export const verifiedFranceClassifiedSites = [
  ...supplied.map((site, index) => makeSite(site, index + 1, site.month)),
  ...additional.map((site, index) => makeSite(site, supplied.length + index + 1)),
];

export const pendingVerificationSites = [
  ["https://www.justlanded.com/", "Just Landed", "Current France-specific classified submission flow not confirmed"],
  ["https://freead1.net/", "FreeAd1 France", "France posting page exists, but the current form could not be inspected and the latest indexed ads appear old"],
  ["https://qwikad.com/", "QwikAd", "Current site and France submission flow could not be confirmed"],
  ["https://fr.stockkcots.com/", "Stockkcots France", "Current site and submission flow could not be confirmed"],
  ["https://fr.zobazo.com/", "Zobazo France", "Current site and submission flow could not be confirmed"],
  ["https://fr.classi4u.com/", "Classi4U France", "France classified and post-ad pages were found, but current activity could not be confirmed"],
  ["https://www.adlot.com/", "ADLOT", "Classified functionality is current, but explicit France support could not be confirmed"],
  ["https://www.franceannonces.com/", "France Annonces", "Current listing form appears in search results, but direct access was unavailable"],
  ["https://icimarue.com/", "Icimarue", "France listing functionality appears in search results, but direct access was unavailable"],
  ["https://www.topannonces.fr/", "TOPannonces", "Current site and submission flow could not be confirmed"],
  ["https://tinast.fr/", "Tinast", "Current France classified functionality appears in search results, but direct access was unavailable"],
  ["https://www.denicheo.com/", "Dénichéo", "Current ad flow appears in search results, but the website could not be opened directly"],
].map(([url, websiteName, verificationNote], index) => ({
  id: `france-pending-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName,
  verificationStatus: "Pending Verification",
  verificationDate,
  verificationNote,
}));

export const unavailableSites = [
  { id: "france-unavailable-1", url: "https://www.craigslist.org/", websiteName: "Craigslist", verificationStatus: "Unavailable", verificationDate, verificationNote: "The supplied root redirected to Malaysia rather than France." },
  { id: "france-unavailable-2", url: "https://www.muamat.com/", websiteName: "Muamat", verificationStatus: "Unavailable", verificationDate, verificationNote: "The active site identifies its classifieds and posting as India-focused." },
  { id: "france-unavailable-3", url: "https://www.freeadstime.org/", websiteName: "FreeAdsTime", verificationStatus: "Unavailable", verificationDate, verificationNote: "The supplied domain did not load during prior URL checks." },
  { id: "france-unavailable-4", url: "https://www.adlandpro.com/", websiteName: "AdlandPro", verificationStatus: "Unavailable", verificationDate, verificationNote: "The current platform lists dedicated marketplaces for six other countries, not France." },
];

export const paidFranceClassifiedSites = verifiedFranceClassifiedSites.filter((site) =>
  site.submissionType === "Paid" || site.submissionType === "Free and Paid"
);
