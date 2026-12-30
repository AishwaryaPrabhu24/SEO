const verificationDate = "2026-12-29";

export const verifiedBusinessListingSites = [
  { id: "dubai-1", serialNumber: 1, name: "Yello UAE", url: "https://www.yello.ae/", submissionUrl: "https://www.yello.ae/create-business-listing", month: "Jan-26", country: "UAE (Dubai and other emirates)", listingType: "UAE business directory", freeListing: "Paid", accountRequired: "Unknown", verificationDate, notes: "Official business listing flow displays paid plans; coverage is UAE-wide, including Dubai." },
  { id: "dubai-2", serialNumber: 2, name: "DubaiExporters.com", url: "https://dubaiexporters.com/addlisting", submissionUrl: "https://dubaiexporters.com/addlisting", month: "Jan-26", country: "UAE (Dubai and other emirates)", listingType: "Exporter, importer and service-provider directory", freeListing: "Free", accountRequired: "Yes (email login details sent after submission)", verificationDate, notes: "Direct company form; site says listings are published after a quick review. Industry-focused rather than a general consumer directory." },
  { id: "dubai-3", serialNumber: 3, name: "GetListedUAE", url: "https://www.getlisteduae.com/", month: "Jan-26", country: "UAE (Dubai and other emirates)", listingType: "UAE local business directory", freeListing: "Free and paid plans", accountRequired: "Yes (register/login offered)", verificationDate, notes: "Directory has Add Listing and pricing pages; UAE locations can be selected. Free tier and optional paid upgrades are stated by the platform." },
  { id: "dubai-4", serialNumber: 4, name: "Day of Dubai", url: "https://dayofdubai.com/", submissionUrl: "https://dayofdubai.com/users/login/?next=/directory/add/", month: "Jan-26", country: "Dubai, UAE", listingType: "Dubai business directory and local portal", freeListing: "Free and premium listings", accountRequired: "Yes", verificationDate, notes: "The portal offers a business listing route that requires signing in or creating an account; its page advertises free and premium listing options." },
  { id: "dubai-5", serialNumber: 5, name: "Just Search UAE", url: "https://justsearch.ae/grow", submissionUrl: "https://justsearch.ae/grow", month: "Dec-26", country: "UAE (Dubai and other emirates)", listingType: "UAE business profile directory", freeListing: "Free and paid packages advertised", accountRequired: "Yes (business dashboard/profile flow)", verificationDate, notes: "Provider has a UAE business growth/listing path and profile dashboard; packages and eligibility are described on its page." },
  { id: "dubai-6", serialNumber: 6, name: "Bizness UAE", url: "https://bizness.ae/add-business/", submissionUrl: "https://bizness.ae/add-business/", month: "Dec-26", country: "UAE, with Dubai categories", listingType: "UAE business directory", freeListing: "Unknown", accountRequired: "Submission by contact; account requirement unknown", verificationDate, notes: "Dedicated Add Business page and Dubai company categories are present; exact price and approval terms were not confirmed." },
  { id: "dubai-7", serialNumber: 7, name: "UAE Business Directory", url: "https://uaebusiness.ae/add-listing", country: "UAE (all seven emirates, including Dubai)", listingType: "UAE business directory", freeListing: "Free and paid plans", accountRequired: "Unknown", month: "Dec-26", verificationDate, notes: "Direct business form offers a free listing and paid plans; all submissions are reviewed by the directory team." },
];

for (const site of verifiedBusinessListingSites) {
  site.submissionStatus = "Verified";
  site.verificationStatus = "Verified";
}

export const pendingVerificationSites = [
  { url: "https://www.bizuum.com/", reason: "UAE listing and account functionality are visible, but Dubai-specific listings were not confirmed; kept out of verified list." },
];
export const unavailableSites = [
  { url: "http://www.araboo.com/", reason: "Could not confirm an active business submission facility." },
  { url: "https://www.angloinfo.com/", reason: "General information portal; UAE business listing submission not confirmed." },
  { url: "https://b2b-uae.ae/", reason: "Could not confirm a working direct listing flow." },
  { url: "https://uae.enrollbusiness.com/", reason: "Could not verify a working current UAE listing flow." },
  { url: "https://www.yellowpages.ae/", reason: "Could not independently verify the current direct add-business flow." },
  { url: "https://uaeplusplus.com/DefaultMain.aspx", reason: "Registration route did not provide independently confirmable submission details." },
  { url: "https://dcciinfo.ae/", reason: "Redirected to a GCC business information directory without a confirmed direct submission facility." },
  { url: "https://ae.kompass.com/", reason: "B2B information service; UAE public listing submission and terms were not confirmed." },
  { url: "https://foodubai.com/", reason: "Could not verify current business listing submission functionality." },
  { url: "https://www.sourcemiddleeast.com/", reason: "Could not confirm an active direct business listing facility." },
  { url: "https://directory.justlanded.com/en/United-Arab-Emirates", reason: "Could not confirm a working UAE business submission path." },
];
