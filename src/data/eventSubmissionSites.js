const verifiedEventSubmissionSites = [
  ["allevents", "AllEvents", "https://allevents.in/", "Event discovery and organizer event publishing", "Free and paid options vary by event", "Organizer account required", "Organizer tools support event promotion and ticketing; platform policies apply"],
  ["indiaeve", "IndiaEve", "https://www.indiaeve.com/", "India event listing and ticketing", "Pricing not confirmed", "Account required", "Create New Event flow; publication terms and review not confirmed"],
  ["meetup", "Meetup", "https://www.meetup.com/", "Group event creation and publishing", "Organizer plans/fees may apply", "Yes; organizer account and group", "Organizers can create group events; group rules and plan limits apply"],
  ["youreventfree", "YourEventFREE", "https://www.youreventfree.com/", "Public event listing", "Free", "Registration available; exact requirements not confirmed", "Add Event facility; listings are subject to site rules"],
  ["eventbrite", "Eventbrite", "https://www.eventbrite.com/", "Event creation, ticketing, and public listing", "Free events; fees may apply to paid tickets", "Organizer account required", "Organizer can create and publish events; payment and policy checks apply"],
  ["lastfm", "Last.fm Events", "https://www.last.fm/events", "Music event submissions", "Free; pricing not applicable to listing", "Account required to submit", "Add new event flow; event relevance and moderation rules apply"],
  ["luma", "Luma", "https://lu.ma/", "Event creation and public event pages", "Free and paid ticket options", "Account required", "Hosts can create public event pages; payment and moderation rules apply"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id, serialNumber: index + 1, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus,
  externalLinksAllowed: "Not confirmed; follow platform event rules", month: id === "luma" ? "Dec-26" : "Jan-26", lastVerified: "2026-12-29", verificationStatus: "Verified",
}));

export { verifiedEventSubmissionSites };
