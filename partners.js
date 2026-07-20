// Image sources for each partner logo
const partnerImages = [
    "images/partners/partner-bustour.png",
    "images/partners/partner-cabinrental.png",
    "images/partners/partner-campingadv.png",
    "images/partners/partner-collegetours.png",
    "images/partners/partner-rentalbike.png",
    "images/partners/partner-tourgroup.png"
  ];
  
  // Alt text for each partner logo
  const partnerAltText = [
    "Partner Bus Tours",
    "Partner Cabin Rental",
    "Partner Camping Adventure",
    "Partner College Tours",
    "Partner Bike Rentals",
    "Partner Tour Group"
  ];
  
  let openPartnerList = "";
  
  for (let i = 0; i < partnerImages.length; i++) {
    openPartnerList += "<li class='partner'>";
    openPartnerList += "<img src='" + partnerImages[i] + "' alt='" + partnerAltText[i] + "'>";
    openPartnerList += "</li>";
  }
  
  document.getElementById("partners").innerHTML = openPartnerList;