import { editorPickSites as suppliedEditorPicks, premiumSponsorSites as suppliedPremiumSponsors } from "./sharedClassifiedSponsorSites";

// Only the Editor's Pick candidate that was accessible in the prior verification pass is displayed.
// Sponsor status is kept separate from category submission verification.
export const editorPickSponsorSites = suppliedEditorPicks.filter((site) => site.websiteName === "zimtro.com");
export const premiumSponsorSites = suppliedPremiumSponsors;
