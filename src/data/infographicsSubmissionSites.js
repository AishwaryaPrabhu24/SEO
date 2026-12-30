const verifiedInfographicsSubmissionSites = [
  ["shithot", "Shit Hot Infographics", "https://www.shithot.co.uk/submit/", "Infographic editorial submission", "Free", "Name and email; CAPTCHA", "Submit a published infographic URL and description; editor reviews, typically a few days if accepted"],
  ["lkrllc", "LKRLLC", "https://lkrllc.com/submit-infographics/", "Paid infographic showcase/editorial placement", "Paid; price shown on submission page", "Name and email; form and CAPTCHA", "Editorial review first, then payment; publication is not guaranteed"],
  ["infographicbee", "InfographicBee", "https://www.infographicbee.com/submit-infographics/", "Infographic directory and editorial submission", "Free queue; $14.95 express review", "Name, email, company, and submission details", "Free review may take weeks; express review is 1–5 business days; approval required"],
  ["elearninginfographics", "eLearning Infographics", "https://elearninginfographics.com/submit-education-infographics/", "Education infographic editorial submission", "Free submission; promotional services may be separate", "Contact details required", "Education-focused submission; editorial review and rejection possible"],
  ["infographicjournal", "Infographic Journal", "https://infographicjournal.com/submit-infographics/", "Infographic editorial submission", "Free basic review; paid express $25 and featured $75", "Submission form and contact details", "Basic submissions reviewed and scheduled if approved; queue may take 2–3 weeks"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id, serialNumber: index + 1, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus,
  externalLinksAllowed: "Source/backlink fields vary; do not assume link attributes", month: "Jan-26", lastVerified: "2026-12-29", verificationStatus: "Verified",
}));

export { verifiedInfographicsSubmissionSites };
