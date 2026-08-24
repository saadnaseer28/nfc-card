/*
  EDIT ONLY THIS SECTION FOR EACH CUSTOMER.
*/
const business = {
  companyName: "Your Company Name",
  initials: "YN",
  tagline: "Connect with us",

  review: "https://g.page/YOUR-REVIEW-LINK/review",
  instagram: "https://instagram.com/YOUR-USERNAME",
  tiktok: "https://tiktok.com/@YOUR-USERNAME",
  website: "https://yourwebsite.com"
};

/* Do not edit below this line. */
document.title = business.companyName;
document.getElementById("companyName").textContent = business.companyName;
document.getElementById("logo").textContent = business.initials;
document.getElementById("tagline").textContent = business.tagline;

function setupLink(id, url) {
  const element = document.getElementById(id);
  if (!url || !url.trim()) {
    element.style.display = "none";
    return;
  }
  element.href = url;
}

setupLink("reviewLink", business.review);
setupLink("instagramLink", business.instagram);
setupLink("tiktokLink", business.tiktok);
setupLink("websiteLink", business.website);
