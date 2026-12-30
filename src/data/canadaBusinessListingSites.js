const verificationDate = "2026-12-29";

export const verifiedBusinessListingSites = [
  { id: "ca-1", serialNumber: 1, name: "Fyple Canada", url: "https://www.fyple.ca/", month: "Jan-26", country: "Canada", listingType: "Canadian business directory", freeListing: "Free", accountRequired: "Yes (business-add flow)", verificationDate, notes: "Canada page lists provinces and cities and links to a free add-business flow." },
  { id: "ca-2", serialNumber: 2, name: "Brownbook", url: "https://www.brownbook.net/add-business", submissionUrl: "https://www.brownbook.net/add-business", month: "Jan-26", country: "Canada", listingType: "International business directory with country selection", freeListing: "Free listing advertised", accountRequired: "Unknown", verificationDate, notes: "Direct add-business form includes a required country selection, enabling a Canadian location." },
  { id: "ca-3", serialNumber: 3, name: "LiveBusiness.ca", url: "https://livebusiness.ca/", month: "Jan-26", country: "Canada", listingType: "Canadian business directory", freeListing: "Paid", accountRequired: "Yes (sign-in/listing flow)", verificationDate, notes: "Canadian city directory with a direct Add Your Business path; paid listing plans are displayed." },
  { id: "ca-4", serialNumber: 4, name: "The Canadian Business Directory", url: "https://www.canadianbusinessdirectory.ca/login.php?area=bizlisting", submissionUrl: "https://www.canadianbusinessdirectory.ca/login.php?area=bizlisting", month: "Jan-26", country: "Canada", listingType: "Canadian business directory", freeListing: "Free submission advertised", accountRequired: "Yes", verificationDate, notes: "Canadian business add/submission form is available; the site says submissions are checked." },
  { id: "ca-5", serialNumber: 5, name: "ZipLeaf Canada", url: "https://www.zipleaf.ca/", month: "Jan-26", country: "Canada", listingType: "Canadian local business directory", freeListing: "Free listing advertised", accountRequired: "Unknown", verificationDate, notes: "Canada-specific directory with an Add Listing facility; exact account and moderation requirements were not confirmed." },
  { id: "ca-6", serialNumber: 6, name: "Canada Small Business Directory", url: "https://canadasmallbusiness.ca/add-listing/", submissionUrl: "https://canadasmallbusiness.ca/add-listing/", month: "Dec-26", country: "Canada", listingType: "Canadian business directory", freeListing: "Free basic listing; paid upgrades may be available", accountRequired: "Yes (account/listing flow)", verificationDate, notes: "Direct listing form advertises a free 360-day listing; listings go live after approval." },
  { id: "ca-7", serialNumber: 7, name: "The Canadian Business Directory (TCBD)", url: "https://thecanadianbusinessdirectory.ca/add-your-listing", submissionUrl: "https://thecanadianbusinessdirectory.ca/add-your-listing", month: "Dec-26", country: "Canada", listingType: "National Canadian business directory", freeListing: "Unknown", accountRequired: "Unknown", verificationDate, notes: "Dedicated form states businesses can submit for inclusion; price and moderation terms were not shown in the reviewed page." },
  { id: "ca-8", serialNumber: 8, name: "FindYourCanada", url: "https://findyourcanada.com/add-your-business", submissionUrl: "https://findyourcanada.com/add-your-business", month: "Dec-26", country: "Canada", listingType: "Canadian local business directory", freeListing: "Free", accountRequired: "Yes (claim/dashboard flow)", verificationDate, notes: "Free listing offer covers Canadian provinces and territories; form provides a dedicated business listing." },
  { id: "ca-9", serialNumber: 9, name: "ThreeBestRated Canada", url: "https://threebestrated.ca/submit-business?reason=new", submissionUrl: "https://threebestrated.ca/submit-business?reason=new", month: "Dec-26", country: "Canada", listingType: "Curated Canadian local business directory", freeListing: "Free submission; selective review", accountRequired: "No account requirement shown on submission form", verificationDate, notes: "Businesses can be recommended through a submit form; selection is curated and inclusion is not guaranteed." },
];

for (const site of verifiedBusinessListingSites) {
  site.submissionStatus = "Verified";
  site.verificationStatus = "Verified";
}

export const pendingVerificationSites = [];
export const unavailableSites = [
  { url: "https://www.yalwa.ca/", reason: "Redirects to a classified-services experience; no confirmed business directory add/claim form." },
  { url: "https://redsoxbox.com/", reason: "Not confirmed as a Canadian business directory or business listing platform." },
  { url: "https://indianbusinesscanada.com/", reason: "Could not independently confirm a current public submission/claim facility." },
  { url: "https://www.yellowpages.ca/", reason: "Automated access prevented confirmation of its current direct submission flow in this pass." },
  { url: "http://www.companylisting.ca/", reason: "Could not confirm an active direct business submission facility." },
  { url: "https://www.localbiznetwork.com/canada", reason: "Could not confirm a current working Canadian business listing flow." },
  { url: "https://www.expat.com/", reason: "General expat portal; a Canadian business listing submission facility was not confirmed." },
  { url: "http://www.localsites.ca/", reason: "Could not independently confirm an active submission facility." },
  { url: "https://ca.kompass.com/", reason: "B2B data/marketing directory; public Canadian business listing terms and direct submission were not confirmed." },
  { url: "https://www.freebizads.ca/", reason: "Could not confirm a working current business directory submission facility." },
];
