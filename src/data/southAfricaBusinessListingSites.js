const verificationDate = "2026-12-29";

export const verifiedBusinessListingSites = [
  { id: "za-businessdirectory", name: "The Business Directory South Africa", url: "https://www.thebusinessdirectory.co.za/", submissionUrl: "https://www.thebusinessdirectory.co.za/add-listing/listings/", verificationSource: "https://www.thebusinessdirectory.co.za/add-listing/listings/", country: "South Africa", coverage: "South Africa; international firms with local physical presence", listingType: "National business directory", freeListing: "Free basic listing; paid upgrades", accountRequired: "Email/account and Google profile connection optional", submissionStatus: "Verified", notes: "The live form accepts South African firms, offers an unlimited free package and paid packages, and has fields for business details and website-related links. Duplicate checking is explicitly requested.", verificationDate },
  { id: "za-ezsearch", name: "ezSearch South Africa", url: "https://www.ezsearch.co.za/", submissionUrl: "https://www.ezsearch.co.za/", verificationSource: "https://www.ezsearch.co.za/", country: "South Africa", coverage: "South Africa", listingType: "South African business directory and search engine", freeListing: "Free listing advertised", accountRequired: "Not stated", submissionStatus: "Verified", notes: "The active site identifies itself as a South African business directory, advertises free business listings and exposes a List your business route. Account, verification and moderation details are not stated on the reviewed page.", verificationDate },
  { id: "za-sabusinessdirectory", name: "SA Business Directory", url: "https://www.sabusinessdirectory.co.za/", submissionUrl: "https://www.sabusinessdirectory.co.za/what-to-do/", verificationSource: "https://www.sabusinessdirectory.co.za/what-to-do/", country: "South Africa", coverage: "South Africa", listingType: "Business directory with optional marketplace", freeListing: "Not stated", accountRequired: "Registration required; listing approval before vendor access", submissionStatus: "Verified", notes: "The provider describes a business registration process for South African listings and says marketplace vendor status follows business-listing approval. The reviewed instructions do not state a listing price.", verificationDate },
  { id: "za-dbdigital", name: "DB Digital South Africa Directory", url: "https://dbdigital.co.za/south-africa-business-directory/", submissionUrl: "https://dbdigital.co.za/south-africa-business-directory/", verificationSource: "https://dbdigital.co.za/south-africa-business-directory/", country: "South Africa", coverage: "South Africa", listingType: "Local business directory", freeListing: "Free listing advertised", accountRequired: "Not stated", submissionStatus: "Verified", notes: "The active South Africa directory page advertises free company listings and an Add your business path, with profile fields for contact details, services and photos. Other verification and moderation steps are not stated in the evidence reviewed.", verificationDate },
].map((site, index) => ({ ...site, serialNumber: index + 1, month: "Dec-26" }));

export const originalCandidateAudit = [
  ["https://www.fyple.biz", "Excluded", "Current Fyple site is Australia-focused; South Africa submission support was not confirmed."],
  ["https://agencylist.com/", "Excluded", "Agency directory; South Africa-specific owner listing support was not confirmed."],
  ["https://www.bunity.com/", "Excluded", "Global directory claim/paid options were visible, but South Africa-specific coverage and owner path were not sufficiently confirmed."],
  ["https://www.provenexpert.com", "Excluded", "Review and reputation profile service, not a general South African business directory."],
  ["https://www.thebusinessdirectory.co.za/", "Retained", "Active South African directory with a live owner form and free and paid packages."],
  ["https://sabusinesslistings.co.za/", "Excluded", "Could not verify an active website and current listing submission route."],
  ["https://www.africa-business.com/", "Excluded", "Africa-wide B2B platform; a current South Africa owner listing and terms were not confirmed."],
  ["https://www.businessesforsale.co.za/", "Excluded", "Business-for-sale marketplace, not a general business listing directory."],
  ["https://www.pentopoint.co.za/", "Excluded", "Redirects to unrelated content rather than a South African business directory."],
  ["https://www.businessdirectory.co.za/", "Excluded", "Current owner submission process and current listing terms were not verified."],
  ["https://www.biznizdirectory.co.za/", "Excluded", "Could not verify a live owner add/claim workflow from the reviewed pages."],
  ["https://www.yellosa.co.za/", "Excluded", "Could not verify current operation and an owner submission facility."],
  ["https://www.africadirectoryservices.com/", "Excluded", "Could not verify current operation or a relevant South Africa listing flow."],
  ["https://afrikta.com/", "Excluded", "Pan-African portal; country-specific current owner submission and listing terms were not confirmed."],
  ["https://www.ezsearch.co.za/", "Retained", "Active South African directory advertises free listings and provides a List your business path."],
].map(([url, status, reason]) => ({ url, status, reason }));

export const additionalDirectoryAudit = [
  { url: "https://www.sabusinessdirectory.co.za/what-to-do/", status: "Retained", reason: "Provider details South African business registration and approval path; price is not stated in reviewed instructions." },
  { url: "https://dbdigital.co.za/south-africa-business-directory/", status: "Retained", reason: "Current South African directory advertises free listings and an add-business route." },
];
