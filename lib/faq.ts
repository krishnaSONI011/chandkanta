/** A string is a paragraph; an array of strings is a bullet list. */
export type FaqAnswer = (string | string[])[];
export type Faq = { q: string; a: FaqAnswer };
export type FaqGroup = { id: string; title: string; items: Faq[] };

const fourGirls =
  "Each batch of 4 girls has been provided their separate drawing room, modular kitchen with piped natural gas & gas burners, store room, balcony, wash area, dining table, refrigerator, and television with cable connection.";

export const faqGroups: FaqGroup[] = [
  {
    id: "amenities",
    title: "Amenities & Rooms",
    items: [
      {
        q: "What amenities do I get at Chandrakanta?",
        a: [
          "Each & every tenant gets to enjoy a living room, drawing room, kitchen, wash area and balcony, along with the following services:",
          [
            "Accommodation only for girls, without any brokerage charges",
            "Newly constructed building in a safe, secure, posh & prime location of Indore",
            "24×7 availability of owner(s) & in-house maid & maintenance staff",
            "Furnished with all modern & branded amenities",
            "24×7 high-security CCTV surveillance & security guard",
            "Modular kitchen with PNG line & gas burners",
            "Attached bathrooms with 24×7 hot & cold water",
            "24×7 water supply, with separate bore well & Narmada water connections",
            "High-capacity Aquaguards with both UV & RO",
            "Open terrace of approx. 5,000 sq. ft.",
            "And most importantly, a family environment",
          ],
        ],
      },
      {
        q: "What does Chandrakanta provide in the room?",
        a: [
          "Chandrakanta provides well-furnished rooms, which include individual bedding with storage & a separate almirah with locks, a dedicated electric iron & ironing table, study table, stool, chairs, bookshelves, shoe racks, etc.",
          "All the appliances we use comply with safety standards. These include star-rated Daikin air conditioners, star-rated Crompton & Usha geysers, star-rated refrigerators, LED televisions, and 5-star-rated branded coolers.",
          `Speciality: ${fourGirls}`,
        ],
      },
      {
        q: "Will I get a room with an air cooler and / or air conditioning?",
        a: ["Chandrakanta provides single & twin-sharing air-cooled / air-conditioned rooms with attached washrooms."],
      },
      {
        q: "How many tenants share a common appliance / facility?",
        a: [fourGirls],
      },
      {
        q: "Do you provide Wi-Fi?",
        a: ["Yes, the premises are well equipped with high-speed Wi-Fi / internet."],
      },
      {
        q: "Do I get parking space for my personal vehicle?",
        a: ["Chandrakanta provides a secured parking facility with 24×7 high-security CCTV surveillance and a full-time security guard."],
      },
      {
        q: "Can I bring my personal furniture?",
        a: [
          "We provide well-furnished & spacious rooms with proper ventilation and all necessary modern & branded amenities for every occupant. However, you are free to bring your personal furniture – the charges will not change because of it.",
        ],
      },
    ],
  },
  {
    id: "food",
    title: "Food & Kitchen",
    items: [
      {
        q: "Do you provide meals?",
        a: [
          "Yes. Our in-house kitchen provides healthy & hygienic vegetarian food, including Jain food. Variety is served with multiple healthy items in lunch & dinner, with a wide assortment of North Indian, South Indian, Italian and Chinese dishes, guaranteeing complete nourishment for young girls.",
          "The owner personally keeps a proper & regular check on the cooked food to ensure its quality and nutrition.",
        ],
      },
      {
        q: "Can I cook my own food?",
        a: [
          "Chandrakanta provides delicious & nutritious meals, cooked in a clean & hygienic in-house kitchen, for the entire week. Besides this, we also provide a separate kitchen to our tenants, which is not shared between more than 4 girls.",
        ],
      },
    ],
  },
  {
    id: "safety",
    title: "Safety & Rules",
    items: [
      {
        q: "What security measures are in place for girls / women?",
        a: [
          [
            "24×7 high-security CCTV surveillance",
            "A security guard deployed 24 hours, regularly monitored by the owner",
            "The security team keeps track of the in-coming & out-going of each girl",
            "Restricted entry for any outsider",
            "Daily attendance before locking the premises, to ensure every girl has safely entered",
            "Food from a clean & hygienic in-house kitchen, open for inspection 24×7 by the girls and / or their parents only",
            "ABC-class fire extinguishers installed at various points in the building",
            "All electric & electronic appliances are branded, with star ratings wherever applicable",
          ],
        ],
      },
      {
        q: "Is there a curfew time?",
        a: [
          "Gates are locked at 10:00 PM sharp every day, so tenants are expected to be back by 9:45 PM. In case of an emergency, a justified reason has to be given. Parents will be informed in case of their daughter’s uninformed absence from the premises.",
        ],
      },
      {
        q: "What are Chandrakanta’s hours of operation?",
        a: [
          "Chandrakanta is operational every day from 9:00 AM to 10:00 PM. The owner(s), in-house maids & caretaker staff are available 24×7 in case of any emergency.",
        ],
      },
      {
        q: "What hygiene & COVID-19 safety measures do you follow?",
        a: [
          [
            "For over a decade, Chandrakanta has focused on the cleanliness & hygiene of the complete premises, inside & outside – with daily cleaning as well as disinfection, water treatment and pest control at frequent intervals",
            "Minimal contact with outsiders, thanks to in-house, full-time housekeeping, maintenance & kitchen staff",
            "Everyone entering the premises has their temperature checked",
            "Sanitizer stands installed across the entire building",
            "Every corner of the building is cleaned & sanitized using the most effective chemicals – entirely by the in-house team",
            "Food is cooked by the in-house team under the owners’ own supervision and served in properly sanitized containers",
          ],
        ],
      },
    ],
  },
  {
    id: "services",
    title: "Services",
    items: [
      {
        q: "Do you provide laundry services?",
        a: ["Your comfort is always our first priority. Our in-house team offers paid laundry services."],
      },
      {
        q: "Do you provide house help?",
        a: [
          "Yes. Ambitious girls have their own routines and no time for chores, so Chandrakanta maintains the highest level of hygiene in rooms and surroundings. A dedicated in-house housekeeping & maintenance team is available 24×7 and cleans the entire premises every day.",
        ],
      },
    ],
  },
  {
    id: "booking",
    title: "Fees & Booking",
    items: [
      {
        q: "Can I get a tour of the residence before I book?",
        a: [
          "Yes. Your satisfaction, at the time of booking and throughout your stay, is very important to us. You will be given a tour of our premises so that you feel secure & satisfied before you book your room.",
        ],
      },
      {
        q: "Do you have weekly / monthly rates?",
        a: ["We charge our tenants monthly only – there is no weekly option. Rates may differ according to the package you select."],
      },
      {
        q: "Do I need to pay for the full month if I join in the middle of a month?",
        a: [
          "No. At Chandrakanta, the month cycle starts from the day a tenant joins. All terms & conditions agreed upon are documented and all payments are receipted.",
        ],
      },
      {
        q: "What modes of payment are accepted?",
        a: ["We accept payments through internet banking, cheque, demand draft or cash."],
      },
    ],
  },
  {
    id: "location",
    title: "Location",
    items: [
      {
        q: "What is the nearest landmark?",
        a: [
          "The nearest landmark is Rajshree Apollo Hospitals, Indore (Scheme No. 74 C, Sector D, Vijay Nagar, Indore, Madhya Pradesh – 452010).",
        ],
      },
      {
        q: "What are the location advantages?",
        a: [
          "The accommodation is surrounded by many renowned coaching institutes, colleges, hospitals, police stations, medical stores, banks, shopping complexes & malls, general stores and grocery stores.",
        ],
      },
      {
        q: "Is it close to public transport?",
        a: [
          "The local bus stop for city & travel buses is within a maximum of 1 km from Chandrakanta. Indore Junction railway station is 6 km away and the airport is 15 km from our premises.",
        ],
      },
    ],
  },
];

/** Plain-text answer, for structured data. */
export function answerText(a: FaqAnswer) {
  return a.map((b) => (Array.isArray(b) ? b.join(". ") + "." : b)).join(" ");
}
