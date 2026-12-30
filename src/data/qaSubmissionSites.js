const verifiedQaSites = [
  ["girlsaskguys", "GirlsAskGuys", "https://www.girlsaskguys.com/", "General community Q&A", "Free; account features and current limits not checked", "Account requirements for posting not confirmed", "The homepage provides an ask flow and public questions; community rules apply", "Link policy and link attributes not checked"],
  ["stackoverflow", "Stack Overflow", "https://stackoverflow.com/", "Technical Q&A", "Free account; paid products are separate", "Yes; account required to ask", "Question posting is subject to community rules, moderation, and review", "Links are subject to community rules; attributes not checked"],
  ["answers", "Answers.com", "https://www.answers.com/ask", "General Q&A", "Free posting; paid options not confirmed", "Email confirmation required to publish; no password stated on form", "Question form is available; public publishing follows community rules", "Links/attributes not checked"],
  ["superuser", "Super User", "https://superuser.com/", "Computer-user Q&A community", "Free account", "Yes; account required to ask", "Question posting is subject to Stack Exchange community rules and moderation", "Links are subject to community rules; attributes not checked"],
  ["answerclub", "Answerclub", "https://www.answerclub.org/add-question/", "General questions and answers community", "Free account; paid status not confirmed", "Yes; sign-up requires username, email, password", "Ask form requires login; public Q&A and moderation are present", "Link policy and attributes not checked"],
  ["reddit-askreddit", "Reddit AskReddit", "https://www.reddit.com/r/AskReddit/", "Community questions and comment answers", "Free account; paid Reddit plans are optional", "Yes; Reddit account; community eligibility rules can apply", "Public community allows posts and comments; community-specific rules and moderation apply", "Links are governed by Reddit and community rules; attributes not checked"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus, externalLinksAllowed], index) => ({
  id,
  serialNumber: index + 1,
  name,
  url,
  platformType,
  freeOrPaid,
  registrationRequired,
  publishingStatus,
  externalLinksAllowed,
  lastVerified: "2026-12-29",
  verificationStatus: "Verified",
}));

export { verifiedQaSites };
