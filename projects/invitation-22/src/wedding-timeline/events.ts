import arrival from "./assets/1.webp";
import wedding from "./assets/2.webp";
import food from "./assets/3.webp";
import photoshoot from "./assets/4.webp";

export const weddingEvents = [
  {
    title: "Guest Arrival",
    image: arrival,
    alt: "Shiva and Parvathy walking hand in hand across a sunlit temple courtyard adorned with kolam.",
    description: "Come in, find a familiar face, and take your seat. Our families are so glad you’re here.",
  },
  {
    title: "Wedding",
    image: wedding,
    alt: "Shiva fastening the sacred gold necklace around Parvathy beside the ceremonial homam fire.",
    description: "Gather around the mandap as we tie the knot and begin our married life with your blessings.",
  },
  {
    title: "Food",
    image: food,
    alt: "A South Indian banana-leaf wedding feast with rice, sambar, vadai, appalam, and brass payasam.",
    description: "Join us for a banana-leaf feast. There’s a place at the table for everyone.",
  },
  {
    title: "Photoshoot",
    image: photoshoot,
    alt: "Shiva with trishul and Parvathy gazing into each other’s eyes beneath flowering temple boughs.",
    description: "Gather close for family portraits, then stay for the candid moments in between.",
  },
] as const;
