const coePath = (identifier) =>
    `/centres_of_excellence/${encodeURIComponent(identifier)}`;

export const MegaMenu = [
    {
        name: "Discover Shija",
        icon: "",
        firstSubMenu: [
            {
                name: "The Shija Story",
                icon: "",
                secondSubMenu: [
                    { name: "Overview", path: "/company-overview#overview" },
                    { name: "Vision & Mission", path: "/company-overview#vision" },
                    { name: "Anthem", path: "/company-overview#anthem" },
                    { name: "Awards & Accolades", path: "/company-overview#awards" },
                    { name: "Achievements", path: "/company-overview#achievements" },
                    { name: "Day at Shija", path: "" },
                    { name: "Careers", path: "/careers" },
                ],
            },
            {
                name: "Leadership",
                icon: "",
                secondSubMenu: [
                    { name: "Dr. Palin Khundongbam", path: "/management/dr-palin-khundongbam-founder-chairman" },
                    { name: "Dr. Bonney Khundongbam", path: "/management/dr-bonney-khundongbam-ceo" },
                    { name: "Dr. Jugindra Sorokhaibam", path: "/management/dr-jugindra-sorokhaibam-director-medical-services" },
                    { name: "Mrs. Gayatri Maibam", path: "/management/gayatri-maibam-director-human-resources" },
                    { name: "Mr. Suresh Thokchom", path: "/management/suresh-thokchom-director-executive-director" },
                    { name: "Mr. Santosh Shekhar", path: "/management/santosh-shekhar-general-manager" },
                ],
            },
            {
                name: "Academics & Research",
                icon: "",
                secondSubMenu: [
                    { name: "SAHS", path: "" },
                    { name: "SAN", path: "" },
                    { name: "SPRA", path: "" },
                    { name: "St. Anthony School", path: "" },
                ],
            },
            {
                name: "Media Centre",
                icon: "",
                secondSubMenu: [
                    { name: "Shija in the News", path: "/media-page" },
                    { name: "Press Releases", path: "/press_releases" },
                    { name: "Events", path: "/events" },
                    { name: "Media Gallery", path: "/media_gallery" },
                    { name: "Media Contacts", path: "/media_contacts" },
                ],
            },
            {
                name: "Healer's Circle",
                icon: "",
                secondSubMenu: [],
            },
        ],
    },
    {
        name: "Specialities",
        icon: "",
        firstSubMenu: [
            {
                name: "Centres of Excellence and Specialities",
                icon: "",
                secondSubMenu: [
                    {
                        name: "Anaesthesiology and Critical Care",
                        path: coePath("Anaesthesiology and Critical Care"),
                    },
                    { name: "ENT", path: coePath("ENT") },
                    {
                        name: "General and Laparoscopic Surgery",
                        path: coePath("General and Laparoscopic Surgery"),
                    },
                    { name: "Kidney Sciences", path: coePath("Kidney Sciences") },
                    { name: "NeuroSciences", path: coePath("NeuroSciences") },
                    { name: "Nursing Care", path: coePath("Nursing Care") },
                    { name: "Orthopaedics", path: coePath("Orthopaedics") },
                    {
                        name: "Plastic and Reconstructive Surgery",
                        path: coePath("Plastic and Reconstructive Surgery"),
                    },
                    { name: "View All", path: "/centres_of_excellence" },
                ],
            },
            {
                name: "Find Doctor by Speciality",
                icon: "",
                secondSubMenu: [],
            },
        ],
    },
    {
        type: "logo",
        icon: "",
        path: "",
    },
    {
        name: "Medical Services",
        icon: "",
        firstSubMenu: [
            {
                name: "Second Opinion",
                icon: "",
                path: "",
            },
            {
                name: "Book Appointment",
                icon: "",
                path: "http://103.72.216.194:8001/PatientPortal/TentativeAppointment/TentativeAppointment",
            },
            {
                name: "Lab Test & Diagnostics",
                icon: "",
                path: "http://103.72.216.194:9000/shijareport/",
            },
            {
                name: "Health Check",
                icon: "",
                path: "/health-check",
            },
            {
                name: "Home Care",
                icon: "",
                path: "",
            },
            {
                name: "Emergency",
                icon: "",
                path: "",
            },
        ],
    },
    {
        name: "Health Library",
        icon: "",
        firstSubMenu: [
            {
                name: "Treatments",
                icon: "",
                path: "/treatment",
            },
            {
                name: "Technologies",
                icon: "",
                path: "/technology",
            },
            {
                name: "Ailments",
                icon: "",
                path: "",
            },
            {
                name: "Knowledge Center",
                icon: "",
                path: "",
            },
            {
                name: "Downloads",
                icon: "",
                path: "/downloads",
            },
        ],
    },
]