import { FACTS, HEALTH_NOTE, PRICING, SITE } from "@/lib/site";

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Is it only for keto?",
    a: `It's built for keto: a ${FACTS.defaultCapG}g net carb cap by default, and the recipes are written for it. If you want more room later, for example once you're maintaining, there's a looser low-carb setting (75g net a day) in Settings.`,
  },
  {
    q: "Do I have to log everything I eat?",
    a: "No. You tick off the meals from your plan. If you eat something else, log a rough guess at the carbs and the rest of the day adjusts around it.",
  },
  {
    q: "Can it work around allergies or a vegetarian diet?",
    a: "Yes. Choose vegetarian, pescatarian or no red meat, and leave out dairy, eggs, tree nuts, peanuts, gluten, soy, fish, shellfish, pork or beef. You can also name ingredients you never want to see. Always check labels yourself if an allergy is serious.",
  },
  {
    q: "Net carbs or total carbs?",
    a: "Either. Net carbs is the default; switch to total carbs in Settings and every number in the app follows it.",
  },
  {
    q: "How long do the recipes take?",
    a: "You choose: 15, 20 or 30 minutes, an hour, or no limit. The plan only uses recipes that fit.",
  },
  {
    q: "Who is Avo?",
    a: `Avo is the avocado who sets you up and answers questions about your recipes. Ask Avo uses AI to answer and is part of ${PRICING.proName}, with up to ${FACTS.askAvoPerDay} questions a day. Check anything important for your health with a professional.`,
  },
  {
    q: "Is my data private?",
    a: "There's no account. Your measurements, plans, meal log and weight stay on your iPhone. Anonymous usage data can be switched off in Settings, and questions to Avo are only sent when you ask one. The privacy policy lists everything that leaves your phone and why.",
  },
  {
    q: "Is there an Android version?",
    a: `Not yet. ${SITE.name} is on iPhone for now.`,
  },
  {
    q: "How do I cancel?",
    a: `In your App Store account settings, at any time. Cancel at least 24 hours before the ${PRICING.trialDays}-day trial or your current period ends and you won't be charged again.`,
  },
  {
    q: "Is this medical advice?",
    a: `No. ${SITE.name} is a planning tool. ${HEALTH_NOTE}`,
  },
];
