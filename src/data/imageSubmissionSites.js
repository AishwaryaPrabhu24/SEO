const verifiedImageSubmissionSites = [
  ["postimages", "Postimages", "https://postimages.org/", "Image hosting and shareable image links", "Free; paid plan available", "Not required for basic upload; account options available", "Upload form is public; free size and hotlink limits apply"],
  ["flickr", "Flickr", "https://www.flickr.com/", "Photography community and public photo sharing", "Free plan with limits; Pro paid", "Yes; account", "Upload and publish photos; privacy controls determine visibility"],
  ["deviantart", "DeviantArt", "https://www.deviantart.com/", "Art and photography community publishing", "Free account; paid Core features", "Yes; account", "Submit Your Art flow; community rules and visibility controls apply"],
  ["pbase", "PBase", "https://www.pbase.com/", "Photo galleries and image hosting", "Trial and paid options; current price varies", "Yes; account", "Create an account and upload photos to galleries"],
  ["slickpic", "SlickPic", "https://www.slickpic.com/", "Photography portfolio and public gallery publishing", "Free starter option; paid plans", "Yes; account", "Create and publish a photo portfolio; plan limits apply"],
  ["imagevenue", "ImageVenue", "https://imagevenue.com/", "Image upload, hosting, and shareable galleries", "Free; plan details not confirmed", "No account requirement shown on upload form", "Live upload form supports image upload and gallery creation"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id, serialNumber: index + 1, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus,
  externalLinksAllowed: "Not confirmed; external links are not assumed", month: "Jan-26", lastVerified: "2026-12-29", verificationStatus: "Verified",
}));

export { verifiedImageSubmissionSites };
