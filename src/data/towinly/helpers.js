// The Helpers tab. Facts from the store listing, the user guide's helper chapter,
// landingSlides.js and the founder's story (love and care first).
import { DEMO_NOTE } from "./cast";

export default {
  id: "helpers",
  title: "For helpers",
  lead: "You give time, energy and company. You earn money, a Trust Score that travels with you, and a friend.",
  bodySize: "md",
  sections: [
    {
      id: "h-nearby",
      title: "See who needs a hand near you",
      body: [
        "Your home screen lists requests from elders near you: company, a ride, shopping, cleaning, or something else, each with how far away it is.",
        "Open one, read what is needed, and offer with a short note. The elder reads your profile and your Trust Score and chooses. Your offers, accepted jobs and finished ones wait on My jobs.",
      ],
      shots: ["helper-home", "helper-job-open", "helper-offer-help", "helper-my-jobs"],
    },
    {
      id: "h-score",
      title: "Earn a Trust Score",
      body: [
        "Each person you help can add up to 15 points to your score: 3 for your checked profile, 7 for the seven steps you climb together, and 5 from their review.",
        "A person starts to count once they end a help you did for them.",
        "The score is a reputation. It keeps changing as you connect with new people, and an elder reads it before saying yes.",
      ],
      extra: "score",
      tryTitle: "How your score fills",
      tryLead: "Tap the three parts. Each person you help can add up to 15 points.",
      shots: ["helper-reviews-card"],
    },
    {
      id: "h-ladder",
      title: "The ladder from your seat",
      body: [
        "Every friendship climbs the same seven steps, and both of you say yes to each. The elder's phone number appears only at Phone Ready, and so does yours.",
        "Either side can pause or stop.",
      ],
      extra: "ladder",
      tryTitle: "The seven steps, from the bottom",
      tryLead: "Tap a step to see what it opens. Both of you say yes to each one.",
      shots: ["helper-ladder-open"],
    },
    {
      id: "h-love-first",
      title: "Love and care first, money second",
      body: [
        "The founder's rule for helpers: bring the love and care you would give your own grandparents. An elder should never feel the person beside them is only doing a job.",
        "Money is part of it. Love and care come first.",
      ],
    },
    {
      id: "h-passed-on",
      title: "What elders pass on to you",
      body: [
        "Elders write stories in their boxes: how they met, what they learned the hard way, the recipe nobody else has. Some they share with their helpers. Those appear on your Passed on to me screen, once you have built up trust.",
      ],
      shots: ["helper-passed-on"],
    },
    {
      id: "h-reunions",
      title: "Reunions: a real project",
      body: [
        "Once you are Fully Trusted with an elder, they can ask you to organise a reunion: find the people, reach them, plan the day, host it, and make sure every guest gets home.",
        "It has a beginning, a middle and an end, and a visible reputation at the end of it.",
      ],
      links: [{ label: "The seven steps of a reunion", href: "#reunions" }],
    },
    {
      id: "h-safety",
      title: "Safety both ways",
      body: [
        "The elder's family may be watching the friendship climb, and that protects you too: there is a record of every step both of you agreed to.",
        "You can block and report as well. A block holds on every phone.",
      ],
    },
    {
      id: "h-demo",
      title: "Try it as Harsha",
      body: [
        "Tap Try as a Helper on towinly.com and you are Harsha, 23, a tech support volunteer who likes chess. An elder's three-day Toronto trip is open, and you can offer on it.",
      ],
      extra: "cast:helper",
      more: [DEMO_NOTE],
    },
  ],
};
