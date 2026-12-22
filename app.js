//imports from facilities.js
import { HealthFacility, facilities } from "./facilities.js";

const results = document.querySelector("#result");
const searchBox = document.querySelector("#search_box");

//array of facility objects into cards
function displayFacilities(list) {
  const template = document.querySelector("#facility_template");
  results.textContent = "";

  if (list.length === 0) {
    results.textContent = "No facilities found for that category.";
    return;
  }

  for (const facility of list) {
    //copy of template
    const card = template.content.cloneNode(true);

    //text and contact links for this facility.
    card.querySelector(".facility_category").textContent = facility.category;
    card.querySelector(".facility_name").textContent = facility.name;
    card.querySelector(".facility_services").textContent = facility.services.join(" · ");
    card.querySelector(".facility_aid").textContent = "Financial Aid: " + facility.aidSummary;
    card.querySelector(".facility_address").textContent = facility.address;

    const phone = card.querySelector(".facility_phone");
    phone.textContent = facility.phone;
    phone.href = "tel:" + facility.phone;

    card.querySelector(".facility_website").href = facility.website;

    results.append(card);
  }
}

//filters facilities
function store(event) {
  event.preventDefault();

  const selectedCategory = searchBox.value;
  const matches = [];

  for (const facility of facilities) {
    if (selectedCategory === "" || facility.category === selectedCategory) {
      matches.push(facility);
    }
  }

  results.classList.add("single-column");
  displayFacilities(matches);

  //number of match
  document.querySelector("#content").textContent =
    "Facilities found: " + matches.length;
}

document.querySelector("#search").addEventListener("submit", store);

// show four sample cards when the page opens.
displayFacilities([
  facilities[0],
  facilities[5],
  facilities[11],
  facilities[17]
]);

// handle adding a new local resource
const addResourceForm = document.getElementById("addResourceForm");
const formFeedback = document.getElementById("formFeedback");

addResourceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  //read form inputs, trim spaces and split comma-separated service info
  const name = document.getElementById("clinicName").value.trim();
  const category = document.getElementById("clinicCategory").value;
  const address = document.getElementById("clinicAddress").value.trim();
  const phone = document.getElementById("clinicPhone").value.trim();
  const services = document.getElementById("clinicServices").value
    .split(",")
    .map((service) => service.trim())
    .filter((service) => service !== "");
  const aidSummary = document.getElementById("clinicAid").value.trim();
  const website = document.getElementById("website").value.trim();

  const newFacility = new HealthFacility(name,category,services,address,phone,website,aidSummary);

  facilities.push(newFacility);

  formFeedback.textContent = "Resource submitted successfully!";
  addResourceForm.reset();

  // scroll to the directory so you can select a category and search manually
  document.querySelector("#directory").scrollIntoView({ behavior: "smooth" });
});