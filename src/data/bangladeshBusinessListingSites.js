const verificationDate = "2026-12-29";

export const verifiedBusinessListingSites = [
  { id: "bd-1", serialNumber: 1, name: "BD Business Directory (Biz4BD)", url: "https://www.biz4bd.com/submit-business", submissionUrl: "https://www.biz4bd.com/submit-business", month: "Dec-26", country: "Bangladesh", listingType: "General Bangladesh business directory", freeListing: "Free", accountRequired: "Unknown", verificationDate, notes: "Direct business form includes Bangladesh district and address fields; site identifies the listing as free. Review timing is not shown on the form." },
  { id: "bd-2", serialNumber: 2, name: "List Point BD", url: "https://www.listpointbd.com/", month: "Dec-26", country: "Bangladesh", listingType: "Bangladesh business directory", freeListing: "Free basic option; paid and link-exchange options also described", accountRequired: "No account confirmed; submit by WhatsApp", verificationDate, notes: "The site directs business-listing requests to its WhatsApp contact. Basic listing has restrictions on displayed contact details; publishing/approval timing is not stated." },
];

for (const site of verifiedBusinessListingSites) {
  site.submissionStatus = "Verified";
  site.verificationStatus = "Verified";
}

export const pendingVerificationSites = [
  { url: "https://www.bdebest.com/", reason: "The site advertises factory profile submissions and a free listing, but its linked registration page could not be opened to verify the actual submission flow." },
];
export const unavailableSites = [
  { url: "http://bangladeshyellowpages.com/", reason: "Could not independently confirm an active, usable listing submission facility." },
  { url: "https://allofbd.com/", reason: "Bangladesh information/service portal; no direct business-listing submission confirmed." },
  { url: "https://www.bdtradeinfo.com/", reason: "Business listing service appeared to be a paid/priority offer, but a current direct public submission flow and terms were not confirmed." },
  { url: "https://www.banglasites.com/", reason: "Website directory submission is not the same as a business listing; excluded." },
  { url: "https://www.tradebangla.com.bd/", reason: "Could not verify an active submission facility." },
  { url: "https://bangladeshbusinessdir.com/", reason: "Directory content found, but no working business add/claim flow confirmed." },
  { url: "https://www.bangladeshcircle.com/", reason: "No direct business-listing submission facility confirmed." },
  { url: "https://www.yalwa.com.bd/", reason: "Redirected to a classified-services page rather than a confirmed business directory submission facility." },
  { url: "https://b2bmap.com/", reason: "Global B2B directory; Bangladesh-specific business submission could not be confirmed from the candidate flow." },
  { url: "https://www.provenexpert.com/", reason: "Bangladesh-specific business coverage and listing eligibility not confirmed." },
  { url: "https://www.fyple.biz/", reason: "Country-specific candidate was not a Bangladesh listing service." },
  { url: "https://agencylist.com/", reason: "Agency directory with no confirmed Bangladesh-focused listing eligibility in the inspected flow." },
  { url: "https://www.acompio.com/", reason: "International directory country-specific submission for Bangladesh not confirmed." },
  { url: "https://www.bunity.com/", reason: "Current Bangladesh listing submission and terms could not be confirmed." },
  { url: "https://www.find-us-here.com/", reason: "Could not verify an active Bangladesh business submission facility." },
];
