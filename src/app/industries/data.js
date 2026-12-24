import ecommerce from "@/assets/images/industries/e-commerce.webp";
import education from "@/assets/images/industries/education.webp";
import healthcare from "@/assets/images/industries/healthcare.webp";
import realEstate from "@/assets/images/industries/real-estate.webp";
import restaurants from "@/assets/images/industries/restaurants.webp";
import services from "@/assets/images/industries/services.webp";
import travel from "@/assets/images/industries/travel.webp";

export const tabsData = [
  {
    label: "E-commerce",
    heading: "Local Shops & Online Stores",
    image: ecommerce,
    alt: "Customers looking through clothes in a boutique, and a shopkeeper behind jars of preserves",
    madeFor:
      "Fashion boutiques, furniture shops, electronics stores, grocers, and more.",
    points: [
      {
        heading: "Sell Beyond the Counter",
        description:
          "Customers look through your shelves from the sofa and order in a few taps. A short message tells them when something new arrives.",
      },
      {
        heading: "Your Shop, Your Way",
        description:
          "Show your full range with clear pictures and prices, group it the way you do in the shop, and keep the checkout short and easy to follow.",
      },
      {
        heading: "Stay in Sight",
        description:
          "Your icon on the home screen reminds people of you each time they pick up their phone.",
      },
    ],
  },
  {
    label: "Restaurants",
    heading: "Restaurants, Cafés & Takeaways",
    image: restaurants,
    alt: "Friends sharing a meal in a restaurant, and a waitress taking an order",
    madeFor:
      "Restaurants, coffee shops, bakeries, takeaways, food trucks, and more.",
    points: [
      {
        heading: "Orders Without the Queue",
        description:
          "Guests read the menu, choose their extras and pay in the app, for pick-up or for the table.",
      },
      {
        heading: "Reasons to Come Back",
        description:
          "Share the dish of the day or a quiet-hour offer with a push notification, right when people get hungry.",
      },
      {
        heading: "A Calmer Kitchen",
        description:
          "Orders arrive in writing and in the right sequence, so there is less to repeat, less to correct and more time for your guests.",
      },
    ],
  },
  {
    label: "Services",
    heading: "Everyday Service Businesses",
    image: services,
    alt: "Hairdressers styling the hair of their clients in a salon",
    madeFor:
      "Hair salons, spas, repair shops, cleaning teams, pet groomers, and more.",
    points: [
      {
        heading: "Bookings Around the Clock",
        description:
          "Clients see your free times, choose one and pay if you want them to, even when nobody can answer the phone.",
      },
      {
        heading: "Fewer Missed Visits",
        description:
          "A friendly reminder goes out before each visit, and moving it to another day takes only a moment.",
      },
      {
        heading: "Everything in One Place",
        description:
          "Services, prices, opening hours and directions sit together in your app, so your clients always find the current version.",
      },
    ],
  },
  {
    label: "Education & Coaching",
    heading: "Schools, Courses & Coaching",
    image: education,
    alt: "A teacher helping a child to read, and a coach talking to a young football team",
    madeFor:
      "Schools, language courses, tutors, sports coaches, music teachers, and more.",
    points: [
      {
        heading: "Keep Learners Involved",
        description:
          "Share lessons, timetables and homework in one place, and let everybody know at once when a class moves or a room changes.",
      },
      {
        heading: "Sign-Up Made Easy",
        description:
          "Students or parents choose a course, fill in one short form and see straight away what happens next.",
      },
      {
        heading: "Bring Your Group Together",
        description:
          "Give your students a place for news, events and shared material, so they feel part of something between the lessons too.",
      },
    ],
  },
  {
    label: "Healthcare",
    heading: "Health, Fitness & Wellbeing",
    image: healthcare,
    alt: "Doctors talking with their patients, and a trainer helping a client in a gym",
    madeFor:
      "Medical practices, dentists, therapists, gyms, yoga studios, and more.",
    points: [
      {
        heading: "Closer to Your Patients",
        description:
          "People book a visit, find out how to prepare for it and get a reminder in good time.",
      },
      {
        heading: "Less Work at the Desk",
        description:
          "When visits are booked and moved in the app, the phone rings less and your team can look after the people in the room.",
      },
      {
        heading: "Motivation Between Visits",
        description:
          "Studios and gyms share training plans, open up places in a class and cheer members on with a short message.",
      },
    ],
  },
  {
    label: "Real Estate",
    heading: "Homes, Rentals & Property",
    image: realEstate,
    alt: "Agents handing over the keys of a new home",
    madeFor:
      "Estate agents, letting agents, property managers, holiday homes, and more.",
    points: [
      {
        heading: "Listings People Enjoy",
        description:
          "Large pictures, floor plans and the facts that matter help people see quickly if a home could suit them.",
      },
      {
        heading: "Viewings in a Few Taps",
        description:
          "Interested people choose a time to visit or send a question from the listing itself, and you have all requests in one list.",
      },
      {
        heading: "First to Know",
        description:
          "Tell people when a new home comes in or a price changes, so they hear it from you and not from somebody else.",
      },
    ],
  },
  {
    label: "Travel & Hospitality",
    heading: "Hotels, Tours & Travel",
    image: travel,
    alt: "Travellers finding their way with a map, and a hotel receptionist at the desk",
    madeFor:
      "Small hotels, guest houses, tour guides, travel agents, and more.",
    points: [
      {
        heading: "A Host in Their Pocket",
        description:
          "Guests find their booking, the way to you, breakfast times and your favourite places nearby in one app.",
      },
      {
        heading: "Book on the Move",
        description:
          "Rooms, tours and extras can be booked in a few steps, on the train, at the airport or in the lobby.",
      },
      {
        heading: "See You Next Season",
        description:
          "Stay in touch after the trip with a kind word and an offer that fits, and make coming back an easy choice.",
      },
    ],
  },
];
