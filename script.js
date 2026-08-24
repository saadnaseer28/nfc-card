/*
  EDIT ONLY THIS SECTION FOR EACH CUSTOMER.
*/
const business = {
  companyName: "MOBILESTORE.PK",
  initials: "MS.PK",
  tagline: "Connect with us",

  review: "https://search.google.com/local/writereview?placeid=ChIJU6o1zuqV3zgRe-1ZMSsl4R8",
  instagram: "https://www.instagram.com/mobile.store.pk?igsi=MWJwN2ZoNDd1Y3c3bQ==",
  facebook: "https://facebook.com/mobilestore.pk",
  website: "https://mobilestorepk.com/"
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
