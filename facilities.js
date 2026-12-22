export class HealthFacility {
    constructor(name, category, services, address, phone, website, aidSummary){
    this.name = name;
    this.category = category;
    this.services = services;
    this.address = address;
    this.phone = phone;
    this.website = website;
    this.aidSummary = aidSummary;
    }
}

export const facilities = [
  new HealthFacility(
    "Family Solutions Counseling Center",
    "Mental Health",
    ["Individual counseling", "Couples counseling", "Family counseling"],
    "1105 Hudson Lane, Monroe, LA 71201",
    "318-322-6500",
    "https://familysolutionscounseling.org/contact/",
    "Sliding-scale fee discount & insurance accepted"
  ),
  new HealthFacility(
    "Monroe Behavioral Health Clinic",
    "Mental Health",
    ["Adult mental health", "Youth mental health", "Substance use services"],
    "4800 S. Grand St., Monroe, LA 71202",
    "318-362-5481",
    "https://nedeltahsa.org/monroe-behavioral-health-clinic/",
    "Income-based sliding scale; no one denied for inability to pay"
  ),
  new HealthFacility(
    "Northeast Delta Children & Family Services Clinic",
    "Mental Health",
    ["Child and adolescent mental health", "Substance use services"],
    "2525 Ferrand St., Monroe, LA 71201",
    "318-362-3153",
    "https://nedeltahsa.org/clinic-locations/children-family-services-clinic/",
    "Income-based sliding scale; no one denied for inability to pay"
  ),
  new HealthFacility(
    "Primary Health Services Center Behavioral Health Clinic",
    "Mental Health",
    ["Behavioral health services"],
    "2913 DeSiard St., Suite B, Monroe, LA 71201",
    "318-325-7740",
    "https://phsccenter.org/locations/",
    "Sliding-scale discount & uninsured enrollment help"
  ),
  new HealthFacility(
    "GBC Behavioral Health",
    "Mental Health",
    ["Inpatient mental health care", "Outpatient mental health care"],
    "1001 N. 11th St., Monroe, LA 71201",
    "318-304-2448",
    "https://gbc.la/",
    "Self-pay options & benefit verification by phone"
  ),
  new HealthFacility(
    "St. Francis Endocrinology Clinic",
    "Chronic Illness",
    ["Diabetes care", "Thyroid care"],
    "2600 Tower Dr., Suite 215, Monroe, LA 71201",
    "318-966-6490",
    "https://www.fmolhs.org/locations/northeast-louisiana/st-francis-medical-group-endocrinology-clinic",
    "Hospital financial assistance & payment plans"
  ),
  new HealthFacility(
    "The Arthritis and Diabetes Clinic",
    "Chronic Illness",
    ["Diabetes management", "Diabetes education", "Rheumatoid arthritis", "Lupus", "Gout"],
    "3402 Magnolia Cove, Monroe, LA 71203",
    "318-388-5830",
    "https://www.arthritisanddiabetesclinic.com/",
    "Pre-visit coverage check & self-pay options"
  ),
  new HealthFacility(
    "St. Francis Cardiology Clinic",
    "Chronic Illness",
    ["Cardiology", "Heart care"],
    "1100 N. 18th St., Monroe, LA 71201",
    "318-966-8850",
    "https://www.fmolhs.org/locations/northeast-louisiana/st-francis-medical-group-cardiology-clinic",
    "Hospital financial assistance & payment plans"
  ),
  new HealthFacility(
    "St. Francis Pulmonary Clinic",
    "Chronic Illness",
    ["Pulmonology", "Care for lung and breathing conditions"],
    "517 Catalpa St., Monroe, LA 71201",
    "318-966-6500",
    "https://www.fmolhs.org/locations/northeast-louisiana/st-francis-medical-group-pulmonary-clinic",
    "Hospital financial assistance & payment plans"
  ),
  new HealthFacility(
    "Fresenius Kidney Care South Monroe",
    "Chronic Illness",
    ["Dialysis", "Kidney care"],
    "1710 Southern Ave., Monroe, LA 71202",
    "318-410-0619",
    "https://www.freseniuskidneycare.com/dialysis-centers/louisiana/7528",
    "Social worker billing guidance & kidney aid programs"
  ),
  new HealthFacility(
    "St. Francis Cancer Center",
    "Chronic Illness",
    ["Cancer care", "Hematology", "Outpatient infusion"],
    "411 Calypso St., Suite 200, Monroe, LA 71201",
    "318-966-1970",
    "https://www.fmolhs.org/locations/northeast-louisiana/st-francis-cancer-center",
    "Financial counseling, charity care & payment plans"
  ),
  new HealthFacility(
    "Primary Health Services Center Primary Care Clinic",
    "Primary Care",
    ["Routine checkups", "Preventive screenings", "Chronic disease management"],
    "2913 DeSiard St., Monroe, LA 71201",
    "318-651-9914",
    "https://phsccenter.org/locations/",
    "Sliding-scale discount & prescription assistance"
  ),
  new HealthFacility(
    "PHSC Pediatric and Women's Health Clinic",
    "Children's and Women's Health",
    ["Pediatric care", "Women's health services"],
    "2915 Betin Ave., Monroe, LA 71201",
    "318-651-9945",
    "https://ldh.la.gov/directory/detail/13043",
    "Sliding-scale fee discount & low-cost family care"
  ),
  new HealthFacility(
    "Primary Health Services Center Dental Clinic",
    "Dental Care",
    ["Dental exams", "Teeth cleaning", "Preventive dental care"],
    "2914 Betin Ave., Monroe, LA 71201",
    "318-323-4450",
    "https://phsccenter.org/locations/",
    "Sliding-scale dental fees based on household income"
  ),
  new HealthFacility(
    "Ochsner LSU Health Monroe Medical Center Urgent Care",
    "Urgent Care",
    ["Urgent care for nonemergency illnesses and injuries"],
    "4864 Jackson St., Monroe, LA 71202",
    "318-330-7000",
    "https://www.ochsnerlsuhs.org/locations/monroe-medical-center",
    "Financial counseling & charity care for eligible patients"
  ),
  new HealthFacility(
    "Ochsner LSU Health Monroe Medical Center Emergency Department",
    "Emergency Care",
    ["24-hour hospital emergency care"],
    "4864 Jackson St., Monroe, LA 71202",
    "318-330-7000",
    "https://www.ochsnerlsuhs.org/locations/monroe-medical-center",
    "Emergency care regardless of ability to pay; financial aid available"
  ),
  new HealthFacility(
    "St. Francis Community Health Center Adult Rehabilitation",
    "Rehabilitation and Physical Therapy",
    ["Adult outpatient rehabilitation", "Physical therapy", "Occupational therapy", "Speech therapy"],
    "2600 Tower Dr., Suite 314, Monroe, LA 71201",
    "318-966-6335",
    "https://www.fmolhs.org/locations/northeast-louisiana/st-francis-community-health-center",
    "Hospital financial assistance & payment plans"
  ),
  new HealthFacility(
    "Ouachita Parish Health Unit",
    "Public Health and Wellness",
    ["Immunizations", "WIC nutrition services", "Reproductive health services"],
    "1650 DeSiard St., Monroe, LA 71201",
    "318-361-7370",
    "https://ldh.la.gov/directory/ouachita-parish-health-unit",
    "Free & low-cost public health programs"
  )
];