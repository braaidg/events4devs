export interface EventItem {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "Tech Conference 2024",
    slug: "tech-conference-2024",
    location: "New York, USA",
    date: "2024-09-15",
    time: "10:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Global Dev Summit",
    slug: "global-dev-summit",
    location: "San Francisco, USA",
    date: "2024-10-20",
    time: "9:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "AI & ML Expo",
    slug: "ai-ml-expo",
    location: "London, UK",
    date: "2024-11-05",
    time: "11:00 AM",
  },
  {
    image: "/images/event4.png",
    title: "Cloud Computing Forum",
    slug: "cloud-computing-forum",
    location: "Berlin, Germany",
    date: "2024-12-10",
    time: "10:30 AM",
  },
  {
    image: "/images/event5.png",
    title: "Cybersecurity Workshop",
    slug: "cybersecurity-workshop",
    location: "Tokyo, Japan",
    date: "2025-01-15",
    time: "1:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "Blockchain Summit",
    slug: "blockchain-summit",
    location: "Toronto, Canada",
    date: "2025-02-20",
    time: "2:00 PM",
  },
];
