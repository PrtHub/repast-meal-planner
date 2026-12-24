import { FACTS, HEALTH_NOTE, PRICING, SITE } from "@/lib/site";

export type Dish = { id: string; name: string; netCarbs: number; minutes: number; vegetarian?: boolean };

/**
 * Net carbs per serving at the standard portion and total minutes, read from
 * the app's recipe pool (RECIPE_POOL in the app repo) in December 2026. The
 * photos in /assets/dishes are the app's own.
 */
export const DISHES_A: Dish[] = [
  { id: "salmon-lemon-asparagus", name: "Salmon with lemon asparagus", netCarbs: 3.8, minutes: 23 },
  { id: "ribeye-chimichurri", name: "Ribeye with chimichurri", netCarbs: 4.1, minutes: 22 },
  { id: "cobb-salad", name: "Cobb salad", netCarbs: 5.1, minutes: 27 },
  { id: "shakshuka-eggs", name: "Shakshuka-style eggs", netCarbs: 9.5, minutes: 26, vegetarian: true },
  { id: "chicken-spinach-lemon-skillet", name: "Lemon chicken with wilted spinach", netCarbs: 3.8, minutes: 15 },
  { id: "greek-salad-halloumi", name: "Greek salad with grilled halloumi", netCarbs: 9.3, minutes: 18, vegetarian: true },
  { id: "beef-taco-bowl", name: "Beef taco bowl", netCarbs: 6.6, minutes: 25 },
  { id: "scallops-asparagus-lemon", name: "Seared scallops with asparagus", netCarbs: 8.9, minutes: 12 },
  { id: "lamb-kofta-tzatziki", name: "Lamb kofta with tzatziki", netCarbs: 6.3, minutes: 35 },
  { id: "halloumi-veg-skewers", name: "Halloumi and vegetable skewers", netCarbs: 10.3, minutes: 24, vegetarian: true },
  { id: "zoodle-meatballs-parmesan", name: "Zucchini noodles with meatballs", netCarbs: 9.7, minutes: 35 },
  { id: "eggplant-parmigiana", name: "Eggplant parmigiana", netCarbs: 13, minutes: 43, vegetarian: true },
  { id: "bacon-egg-skillet", name: "Bacon, egg and avocado skillet", netCarbs: 2.6, minutes: 17 },
  { id: "seafood-stew", name: "Tomato and fennel seafood stew", netCarbs: 7.6, minutes: 45 },
];

export const DISHES_B: Dish[] = [
  { id: "shrimp-garlic-zucchini", name: "Garlic shrimp with zucchini ribbons", netCarbs: 7.2, minutes: 12 },
  { id: "garlic-butter-chicken-green-beans", name: "Garlic butter chicken with green beans", netCarbs: 7.6, minutes: 27 },
  { id: "ribeye-compound-butter", name: "Ribeye with herb butter and mushrooms", netCarbs: 5.4, minutes: 28 },
  { id: "chicken-caesar-no-croutons", name: "Chicken Caesar, no croutons", netCarbs: 3.2, minutes: 24 },
  { id: "salmon-avocado-oil", name: "Seared salmon with smashed avocado", netCarbs: 3.3, minutes: 18 },
  { id: "deviled-eggs", name: "Deviled eggs", netCarbs: 1.3, minutes: 17, vegetarian: true },
  { id: "whole-roast-chicken", name: "Whole roast chicken with lemon", netCarbs: 7.4, minutes: 92 },
  { id: "chicken-cacciatore", name: "Chicken cacciatore", netCarbs: 9.7, minutes: 57 },
  { id: "paneer-pepper-spinach", name: "Paneer with peppers and spinach", netCarbs: 9.9, minutes: 15, vegetarian: true },
  { id: "tuna-steak-sesame-greens", name: "Seared tuna with sesame greens", netCarbs: 6.3, minutes: 16 },
  { id: "steak-and-eggs", name: "Steak and eggs", netCarbs: 2.2, minutes: 15 },
  { id: "chicken-curry-coconut", name: "Coconut chicken curry", netCarbs: 8.7, minutes: 37 },
  { id: "smoked-salmon-cucumber-rounds", name: "Smoked salmon on cucumber rounds", netCarbs: 5.1, minutes: 4 },
  { id: "crispy-pork-belly-sauerkraut", name: "Crisp pork belly with sauerkraut", netCarbs: 1.7, minutes: 130 },
];

/** A sample planned week at a 20g net cap and 1,690 kcal a day. */
export const SAMPLE_WEEK = [
  { day: "Mon", g: 15.4 },
  { day: "Tue", g: 14.8 },
  { day: "Wed", g: 13.7 },
  { day: "Thu", g: 14.8 },
  { day: "Fri", g: 14.7 },
  { day: "Sat", g: 14.8 },
  { day: "Sun", g: 17.2 },
];

export type Step = { key: string; cap: string; title: string; body: string; img: string; alt: string };

export const STEPS: Step[] = [
  {
    key: "today",
    cap: "Today",
    title: "Open it and the day is already decided.",
    body: "Net carbs left today, protein and fat against your targets, and the next meal with its photo. Tick it off when you've eaten it.",
    img: "/assets/app/01-today-phone.webp",
    alt: "The Today screen: 15.7g of net carbs left out of 20, split into what's eaten, lunch and dinner, with a tofu and avocado bowl up next.",
  },
  {
    key: "week",
    cap: "Your week",
    title: "Seven days, each under your cap.",
    body: "Every day is checked against your limit before you see it. Swap a meal, lock the ones you love, or rebuild the days ahead. Leftovers are planned in.",
    img: "/assets/app/03-week-phone.webp",
    alt: "The Week screen: Thursday at 19.8 of 20g net, with breakfast, lunch and dinner and a Swap button on each.",
  },
  {
    key: "recipe",
    cap: "Recipes",
    title: "Every recipe scaled to your portion.",
    body: "Ingredient amounts follow your plan, so the numbers match what you eat. Out of something? Each swap shows what it does to the carbs.",
    img: "/assets/app/04-recipes-phone.webp",
    alt: "A recipe page for lemon chicken with wilted spinach: 579 kcal, 5.6g net carbs, 73g protein and 28g fat, with ingredients scaled 1.5 times.",
  },
  {
    key: "cook",
    cap: "Cook mode",
    title: "One step at a time, timers included.",
    body: "Large type you can read from the stove. Tap a time in a step to start a timer, and it keeps running while you move on.",
    img: "/assets/app/06-cook-phone.webp",
    alt: "Cook mode on step 1 of pork chops with sauerkraut, with a 5:41 timer running.",
  },
  {
    key: "shop",
    cap: "Shopping",
    title: "One list for the whole week.",
    body: "Sorted by aisle and rounded to the packs you'll actually buy. Check the kitchen first, and the staples you already have stay off the list.",
    img: "/assets/app/07-shop-phone.webp",
    alt: "The shopping list: 21 items to buy, the kitchen check done with 14 items already at home, and produce ticked off.",
  },
  {
    key: "ateout",
    cap: "Eating out",
    title: "Ate something else? The day adjusts.",
    body: "Log a rough guess at the carbs. The meals left today keep the same dishes, resized to fit what's left of your cap.",
    img: "/assets/app/08-ate-out-phone.webp",
    alt: "Logging a Chicken Caesar eaten instead of lunch at about 9g of net carbs, and dinner resized to fit.",
  },
];

export const SETUP_ROWS: { cap: string; chips: string[] }[] = [
  { cap: "Your goal", chips: ["Lose weight", "Stay where I am", "Build muscle"] },
  { cap: "You eat", chips: ["Everything", "No red meat", "Pescatarian", "Vegetarian"] },
  {
    cap: "Leave out",
    chips: ["Dairy", "Eggs", "Tree nuts", "Peanuts", "Gluten", "Soy", "Fish", "Shellfish", "Pork", "Beef"],
  },
  { cap: "Cooking time", chips: ["15 min", "20 min", "30 min", "1 hour", "No limit"] },
  { cap: "Kitchen", chips: ["Stove and oven", "Air fryer", "Slow cooker", "Blender", "Grill"] },
  { cap: "Meals a day", chips: ["2", "3", "3 + 2 snacks"] },
];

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
