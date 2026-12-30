const verifiedForumSubmissionSites = [
  ["warriorforum", "Warrior Forum", "https://www.warriorforum.com/", "Marketing discussion forum", "Yes; account", "Member profile; post links remain subject to community rules", "Free forum registration; other paid services exist"],
  ["blackhatworld", "BlackHatWorld", "https://www.blackhatworld.com/forums/", "Digital marketing discussion forums", "Yes; account", "Member profile and posts; link permissions depend on rules and moderation", "Registration; paid upgrades/marketplace options may apply"],
  ["delphi-forums", "Delphi Forums", "https://www.delphiforums.com/", "Public forums and live chat communities", "Yes for participation; registration", "Profile and forum messages; external links subject to each forum's rules", "Free forums available; host/premium options vary"],
  ["formz-forums", "FormZ Forums", "https://forums.formz.com/", "Product-specific design software discussion forum", "Yes; account", "Member profile and relevant discussion posts; exact link policy not confirmed", "Registration required; no posting fee shown"],
  ["namepros", "NamePros", "https://www.namepros.com/", "Domain name and web industry forum", "Yes; account", "Member profile and relevant discussion posts; promotional links are rule-governed", "Registration required; marketplace features may be paid"],
  ["wordreference", "WordReference Forums", "https://forum.wordreference.com/", "Language and translation discussion forum", "Yes; account", "Member profile and relevant discussion posts; promotional links are not assumed permitted", "Registration required; no posting fee shown"],
  ["cohones", "Cohones / MMA Rocks Forum", "https://cohones.mmarocks.pl/", "MMA discussion forum linked from MMA Rocks", "Yes; account", "Member profile and relevant MMA discussion; link policy not confirmed", "Registration required; no posting fee shown", "Dec-26"],
].map(([id, name, url, platformType, registrationRequired, linkPlacementOptions, freeOrPaid, month = "Jan-26"], index) => ({
  id,
  serialNumber: index + 1,
  name,
  url,
  platformType,
  registrationRequired,
  linkPlacementOptions,
  freeOrPaid,
  publishingStatus: "Participate under each forum's rules; moderation applies",
  month,
  lastVerified: "2026-12-29",
  verificationStatus: "Verified active forum",
}));

const pendingVerificationSites = [
  { url: "https://www.affilorama.com/", reason: "Training site; current open forum participation was not confirmed." },
  { url: "https://malavidafilms.com/forum/index.php", reason: "Could not independently verify an active forum." },
  { url: "https://www.forumfree.it/", reason: "Could not independently inspect current forum participation flow." },
  { url: "https://forumkinopoisk.ru/index.php", reason: "Could not independently verify current accessibility and participation." },
  { url: "https://forum.codeigniter.com/", reason: "Could not open the current forum in the verification check." },
  { url: "https://www.webmasterworld.com/", reason: "Could not independently verify current forum access and registration flow." },
  { url: "https://www.siteownersforums.com/", reason: "Could not independently verify current forum access and participation." },
  { url: "https://www.techsupportforum.com/", reason: "Could not independently verify current forum access and participation." },
  { url: "https://moz.com/community/q/", reason: "Supplied Q&A route is not confirmed as an active forum submission community." },
];

const unavailableSites = [];

export { verifiedForumSubmissionSites, pendingVerificationSites, unavailableSites };
