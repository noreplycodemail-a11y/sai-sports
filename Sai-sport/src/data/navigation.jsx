export const navigation = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    panelMeta: {
      eyebrow: "GET TO KNOW US",
      heading: "Built with Purpose.",
      description: "Passion for sports. Commitment to excellence.",
    },
    children: [
      {
        number: "01",
        name: "Our Story",
        description: "Our journey, craft, and heritage since 2003.",
        path: "/about/our-story",
      },
      {
        number: "02",
        name: "Director's Message",
        description: "Leadership vision from founder Mr. Alok Puri.",
        path: "/about/directors-message",
      },
      {
        number: "03",
        name: "Mission & Vision",
        description: "Our purpose, quality standards, and future.",
        path: "/about/mission-vision",
      },
    ],
  },
  {
    name: "Products",
    path: "/products",
  },
  {
    name: "Clients",
    path: "/clients",
  },
  {
    name: "Blog",
    path: "/blog",
  },
  {
    name: "Career",
    path: "/career",
  },
  {
    name: "Contact Us",
    path: "/contact",
  },
];
