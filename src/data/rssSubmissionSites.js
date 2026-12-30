const verifiedRssSubmissionSites = [
  {
    id: "rss-verzeichnis",
    serialNumber: 1,
    name: "RSS-Verzeichnis",
    url: "https://www.rss-verzeichnis.de/anmelden.php",
    platformType: "RSS feed directory submission",
    accessType: "Submission form available; editorial eligibility rules apply",
    registrationRequired: "Not confirmed",
    month: "Jan-26",
    lastVerified: "2026-12-29",
    verificationStatus: "Verified submission form",
    notes: "Requires an RSS feed with at least three entries and regular updates; German-language form.",
  },
  {
    id: "feedshark",
    serialNumber: 2,
    name: "Feed Shark",
    url: "https://feedshark.brainbliss.com/",
    platformType: "RSS feed ping / update notification",
    accessType: "Free form; RSS URL is optional",
    registrationRequired: "No account indicated",
    month: "Jan-26",
    lastVerified: "2026-12-29",
    verificationStatus: "Verified submission form",
    notes: "Accepts an RSS URL as part of a blog update ping; this is not a feed-directory listing.",
  },
  {
    id: "r-bloggers",
    serialNumber: 3,
    name: "R-bloggers",
    url: "https://www.r-bloggers.com/add-your-blog/",
    platformType: "Niche RSS aggregation and editorial listing",
    accessType: "Submission form; R-focused feed and content rules",
    registrationRequired: "No account details stated on the public submission page; form is embedded",
    month: "Jan-26",
    lastVerified: "2026-12-29",
    verificationStatus: "Verified submission instructions and form",
    notes: "Requires an R-related feed, full post content, at least two existing posts, and a reciprocal site link; editorial acceptance is controlled by the publisher.",
  },
];

const pendingVerificationSites = [
  { url: "http://www.realtyfeedsearch.com", reason: "Directory is active, but its linked feed-submission route could not be opened to confirm a working form." },
  { url: "http://www.readablog.com", reason: "Could not independently verify an active RSS submission facility." },
  { url: "http://www.blogflux.com", reason: "Active blog directory; the add-blog flow did not expose a confirmable RSS-feed submission field." },
  { url: "http://www.wingee.com", reason: "Could not independently verify the domain and feed-submission facility." },
  { url: "https://rssorange.com", reason: "Directory homepage is active, but its linked feed-submission form could not be opened." },
  { url: "http://www.rss-network.com", reason: "Could not confirm a working current submission page." },
  { url: "http://www.rss-specifications.com/rss-submission.htm", reason: "The page is an old directory of other services, not a current submission service itself." },
  { url: "https://www.plazoo.com", reason: "Could not independently verify current feed submission." },
  { url: "https://rapidfeeds.com/", reason: "Feed creation and hosting tools do not establish public directory submission." },
];

const unavailableSites = [
  { url: "http://www.rss-network.com/submitrss.php", reason: "Submission endpoint could not be reached." },
];

export { verifiedRssSubmissionSites, pendingVerificationSites, unavailableSites };
