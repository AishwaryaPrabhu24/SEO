const verificationDate = "2026-12-29";

export const verifiedBusinessListingSites = [
  { id: "au-1", serialNumber: 1, name: "Australian Business Directory", url: "https://www.australian-businessdirectory.com.au/add-business", month: "Dec-26", country: "Australia", listingType: "General Australian business directory", freeListing: "Freemium", accountRequired: "Yes (free account)", verificationDate, notes: "Standard listing is free; optional paid plans are offered. Requires an Australian business, ABN, local phone and address; new listings are manually checked, usually within 1–2 business days." },
  { id: "au-2", serialNumber: 2, name: "AUS Business Directory", url: "https://ausbusinessdirectory.com.au/", submissionUrl: "https://ausbusinessdirectory.com.au/login/?redirect_to=https%3A%2F%2Fausbusinessdirectory.com.au%2Fadd-directory-listing%2F", month: "Dec-26", country: "Australia", listingType: "General Australian business directory", freeListing: "Free", accountRequired: "Yes (free account)", verificationDate, notes: "Australian state and category directory with free account creation; the site says entries are manually activated after verification/approval." },
  { id: "au-3", serialNumber: 3, name: "Localtree", url: "https://www.localtree.com.au/submit-listing/", month: "Dec-26", country: "Australia", listingType: "Local business directory", freeListing: "Free and paid plans", accountRequired: "Unknown", verificationDate, notes: "Direct submit-listing page; the plan page shows a free basic listing and paid upgrades. Review/account requirement was not clear." },
  { id: "au-4", serialNumber: 4, name: "Yellow Pages Australia", url: "https://www.yellow.com.au/product/yellow-online", submissionUrl: "https://get.yellow.com.au/", month: "Dec-26", country: "Australia", listingType: "National business directory", freeListing: "Free and paid plans", accountRequired: "Unknown", verificationDate, notes: "Official Yellow Pages listing product states a free listing and provides a List Your Business route; paid plans are also offered." },
  { id: "au-5", serialNumber: 5, name: "The Local List", url: "https://thelocallist.com.au/add-business", submissionUrl: "https://thelocallist.com.au/add-business", month: "Dec-26", country: "Australia", listingType: "Local business directory", freeListing: "Free basic listing; optional premium features", accountRequired: "Unknown", verificationDate, notes: "Direct multi-step business listing form; the service states an Australian business eligibility requirement." },
  { id: "au-6", serialNumber: 6, name: "Localsearch", url: "https://business.localsearch.com.au/free-listing", month: "Dec-26", country: "Australia", listingType: "Local business directory", freeListing: "Free", accountRequired: "Unknown", verificationDate, notes: "Provider advertises a complimentary business profile; a local specialist activates the listing after submission." },
  { id: "au-7", serialNumber: 7, name: "ThreeBestRated Australia", url: "https://threebestrated.com.au/submit-business?reason=new", submissionUrl: "https://threebestrated.com.au/submit-business?reason=new", month: "Dec-26", country: "Australia", listingType: "Curated local business directory", freeListing: "Free submission; selective editorial review", accountRequired: "No account requirement shown on submission form", verificationDate, notes: "Businesses may be recommended through a form; inclusion is curated and not guaranteed." },
  { id: "au-8", serialNumber: 8, name: "Hotfrog Australia", url: "https://www.hotfrog.com.au/", month: "Jan-26", country: "Australia", listingType: "Business directory", freeListing: "Unknown", accountRequired: "Yes (sign-in/listing flow)", verificationDate, notes: "Australian directory with an Add a Business entry point; current listing price and review terms were not confirmed." },
  { id: "au-9", serialNumber: 9, name: "SearchFrog Australia", url: "https://searchfrog.com.au/", month: "Jan-26", country: "Australia", listingType: "Business directory", freeListing: "Paid plans shown; no free listing confirmed", accountRequired: "Unknown", verificationDate, notes: "Australian listing service; its add-listing route leads to a pricing page." },
];

for (const site of verifiedBusinessListingSites) {
  site.submissionStatus = "Verified";
  site.verificationStatus = "Verified";
}

export const pendingVerificationSites = [];
export const unavailableSites = [
  { url: "https://at.enrollbusiness.com/", reason: "Austria-specific directory, not Australia." },
  { url: "https://at.kompass.com/", reason: "Austria-specific directory, not Australia." },
  { url: "https://www.hotfrog.at/", reason: "Austria-specific directory, not Australia." },
  { url: "https://www.cylex.at/", reason: "Austria-specific directory, not Australia." },
  { url: "https://koomio.com/", reason: "No direct Australian business submission facility confirmed." },
  { url: "https://finde-offen.at/", reason: "Austria-focused directory; no Australian submission facility confirmed." },
  { url: "https://www.manta.com/", reason: "US-focused business directory; Australian coverage not confirmed." },
  { url: "https://www.cylex-australia.com/", reason: "The submission form indicated local-country restrictions; Australian eligibility could not be completed/confirmed in this check." },
  { url: "http://www.lacartes.com/", reason: "Could not confirm a working, current Australian business submission flow." },
  { url: "https://www.truelocal.com.au/", reason: "No independent current direct submission path confirmed; its business listing route points to Yellow Pages Australia, listed separately." },
  { url: "https://www.yelp.com.au/", reason: "Automated access prevented independent verification of the current Australian business claim flow." },
  { url: "https://au.enrollbusiness.com/Home", reason: "Could not verify a working current Australian listing flow." },
  { url: "https://au.zipleaf.com/", reason: "Could not independently verify the Australian add-listing facility during this pass." },
];
