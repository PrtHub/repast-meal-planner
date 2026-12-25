export interface UseCase {
  slug: string;
  title: string;
  targetAudience: string;
  subtitle: string;
  category: string;
  readingTime: string;
  heroMetrics: { label: string; value: string }[];
  painPoints: { title: string; description: string }[];
  theKetoplateSolution: { title: string; description: string }[];
  sampleMealPlan: {
    mealName: string;
    dish: string;
    macros: string;
    prepTime: string;
  }[];
  contentSections: {
    heading: string;
    body: string[];
    pullquote?: string;
  }[];
  faq: { question: string; answer: string }[];
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonText: string;
  };
}

export const useCases: UseCase[] = [
  {
    "slug": "busy-professionals",
    "title": "Ketoplate for Busy Professionals: Automated Weeknight Keto Without Food Logging",
    "targetAudience": "Founders, corporate executives, attorneys, and consultants working 50+ hours a week",
    "subtitle": "A week of keto dinners decided on Sunday, with a cook-time limit you set, so weeknights start with a plan instead of a question.",
    "category": "Executive Lifestyle",
    "readingTime": "4 min read",
    "heroMetrics": [
      {
        "label": "Days planned at once",
        "value": "7"
      },
      {
        "label": "Cooking time you choose",
        "value": "15 min to no limit"
      },
      {
        "label": "Barcodes to scan",
        "value": "0"
      }
    ],
    "painPoints": [
      {
        "title": "The 6:30 PM Decision Paralysis",
        "description": "After ten hours of high-stakes executive decisions, opening the fridge to figure out what to cook within a 20g net carb limit causes immediate cognitive exhaustion. Takeout becomes the default escape."
      },
      {
        "title": "The Retrospective Food Logging Tax",
        "description": "Typing raw ingredients, weighing butter pats, and scanning barcodes into a food diary app feels like administrative homework after a long workday, leading to 80% abandonment within three weeks."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Upfront Mathematical Constraint Solving",
        "description": "Ketoplate plans your whole week upfront. Every day is under your carb cap, protein is set from your body weight, and dinners are decided before Monday starts."
      },
      {
        "title": "Aisle-by-Aisle Grocery Efficiency",
        "description": "A single consolidated grocery list organized by 7 supermarket aisles means one 25-minute trip on Sunday covers 100% of your weeknight meals with zero wasted produce."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Morning Anchor",
        "dish": "Cold Smoked Salmon Rollups with Herb Cream Cheese",
        "macros": "30g P · 14g F · 1.5g NC",
        "prepTime": "2 mins (0 cook)"
      },
      {
        "mealName": "Midday Fuel",
        "dish": "Pre-Portioned Lemon Herb Grilled Chicken over Baby Greens & Olive Oil",
        "macros": "42g P · 22g F · 3.5g NC",
        "prepTime": "3 mins (carryover)"
      },
      {
        "mealName": "Dinner Anchor",
        "dish": "Cast-Iron Skillet Ribeye with Garlic Herb Butter & Sautéed Asparagus",
        "macros": "48g P · 38g F · 2.5g NC",
        "prepTime": "16 mins (active)"
      }
    ],
    "contentSections": [
      {
        "heading": "Eliminating the Cognitive Overhead of Dinner",
        "body": [
          "Knowledge workers suffer from decision fatigue. Every choice made during the workday depletes executive function. When 7:00 PM arrives, asking 'What fits my macros tonight?' is a recipe for ordering high-carb Thai delivery.",
          "Ketoplate replaces daily decisions with a plan. Answer a few questions once and it builds the week: meals sized to your calories, leftovers planned in, and one shopping list.",
          "During the week, you simply execute what is on your screen. You do not weigh, scan, or guess."
        ],
        "pullquote": "Stop making dinner another executive decision. Plan the week once, then just cook."
      },
      {
        "heading": "The Multi-Portion Batching Engine",
        "body": [
          "Browning two pounds of ground beef takes the exact same 12 minutes as browning one pound. Roasting four chicken thighs takes the exact same 30 minutes as roasting two.",
          "Ketoplate plans leftovers in, so some nights you cook once and eat twice, and the shopping list counts each cook only once."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can I adjust prep time ceilings if I have late meetings?",
        "answer": "Yes. Choose a cooking time of 15 or 20 minutes in Ketoplate and it only plans recipes whose total time, prep plus cooking, fits inside it."
      },
      {
        "question": "What if I travel mid-week for business?",
        "answer": "Ketoplate plans seven days at a time. If you'll be away for part of the week, swap or skip those meals and buy only what you need from the list."
      }
    ],
    "cta": {
      "eyebrow": "EXECUTIVE PRODUCTIVITY",
      "title": "Automate your weeknight keto meals on iPhone.",
      "description": "Ketoplate plans your week of keto meals under 20g net carbs a day, so there are no daily kitchen decisions and no food diary to keep.",
      "buttonText": "Plan executive keto on iPhone"
    }
  },
  {
    "slug": "glp1-patients",
    "title": "Ketoplate for GLP-1 Patients: Protecting Muscle Mass on Semaglutide & Tirzepatide",
    "targetAudience": "Individuals taking Ozempic, Wegovy, Mounjaro, or Zepbound who pair medication with keto",
    "subtitle": "When appetite is low, protein is easy to miss. Ketoplate plans to 1.8g of protein per kg of body weight on keto, so smaller meals still count.",
    "category": "Metabolic Pharmacology",
    "readingTime": "8 min read",
    "heroMetrics": [
      {
        "label": "Protein target on keto",
        "value": "1.8g per kg"
      },
      {
        "label": "Meals a day",
        "value": "2, 3 or 3 + 2 snacks"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The Sarcopenic Muscle Wasting Trap",
        "description": "Clinical trials like STEP-1 prove that 25% to 40% of weight lost on GLP-1 agonists is lean muscle tissue, not fat. When appetite drops by 60%, patients instinctively under-eat protein."
      },
      {
        "title": "Early Satiety with High-Fat Foods",
        "description": "GLP-1 medications delay gastric emptying. Eating traditional high-fat keto foods causes premature fullness before the patient hits their vital daily protein floor."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Protein-First Constraint Modeling",
        "description": "Ketoplate sets protein first, at 1.8g per kilogram of body weight on keto, then fills the rest of your calories, with every day under your carb cap."
      },
      {
        "title": "Leucine-Threshold Meal Anchoring",
        "description": "Ketoplate shows the protein in every meal and every day against your target, so you can see that it's covered even when your appetite is small."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "First Anabolic Anchor",
        "dish": "Pasture-Raised Egg White Omelet with Lean Turkey & Baby Spinach",
        "macros": "38g P · 8g F · 2g NC",
        "prepTime": "8 mins"
      },
      {
        "mealName": "Midday Compact Bolus",
        "dish": "Cold Flaked Wild Salmon with Avocado Oil Mayo & Cucumber Slices",
        "macros": "42g P · 16g F · 1.5g NC",
        "prepTime": "4 mins (0 cook)"
      },
      {
        "mealName": "Evening Protein Anchor",
        "dish": "Seared 93/7 Lean Ground Beef Bowl with Steamed Broccoli Florets",
        "macros": "46g P · 14g F · 3.5g NC",
        "prepTime": "12 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "The Clinical Reality of GLP-1 Weight Loss",
        "body": [
          "Semaglutide and tirzepatide have revolutionized obesity medicine by mimicking incretin hormones, delaying gastric motility, and activating hypothalamic satiety centers.",
          "However, Dual-Energy X-ray Absorptiometry (DXA) sub-studies from major clinical trials reveal that up to 39% of total lost mass is fat-free skeletal muscle.",
          "Skeletal muscle is the single largest site for postprandial glucose disposal and the primary determinant of resting metabolic rate (RMR). When patients cease GLP-1 therapy after losing significant muscle, their lowered RMR virtually guarantees rapid fat rebound."
        ],
        "pullquote": "Appetite suppression without an unyielding protein floor causes up to 40% lean skeletal muscle loss."
      },
      {
        "heading": "Breaching the Leucine Threshold Twice Daily",
        "body": [
          "Muscle Protein Synthesis (MPS) is an all-or-nothing intracellular switch governed by mTORC1. To trigger MPS in human skeletal tissue, circulating levels of the essential branched-chain amino acid leucine must reach approximately 2.5g to 3.0g within a 90-minute postprandial window.",
          "A patient who grazes on four 10-gram protein snacks throughout the day never hits this threshold. MPS remains dormant while whole-body protein breakdown continues.",
          "If appetite is low, choose two or three meals a day in Ketoplate and your protein target is planned across those meals, with the amount shown on each one."
        ]
      },
      {
        "heading": "Inverting the Macro Sequence for Low Hunger",
        "body": [
          "Because GLP-1 slows stomach emptying, bulky high-fat meals cause severe discomfort and sulfur burps.",
          "A useful habit when appetite is small: eat the protein on your plate first, vegetables second, and the fats last.",
          "This guarantees that even if early fullness strikes mid-meal, 100% of your critical amino acid floor has already been ingested."
        ]
      }
    ],
    "faq": [
      {
        "question": "How does Ketoplate set my protein target?",
        "answer": "Ketoplate sets protein from your body weight: 1.8g per kilogram on keto. It is a planning tool, so if you take a GLP-1 medicine, agree your protein target with your doctor or dietitian."
      },
      {
        "question": "Can I use Ketoplate if GLP-1 medicine makes me nauseous?",
        "answer": "You can choose two meals a day and leave out foods you can't face, and Ask Avo can suggest lighter swaps for a recipe. If nausea is persistent, speak to your prescriber."
      }
    ],
    "cta": {
      "eyebrow": "LEAN MASS PRESERVATION",
      "title": "Protect your skeletal muscle while taking GLP-1s.",
      "description": "Ketoplate sets protein at 1.8g per kilogram of body weight on keto and plans every day under your carb cap.",
      "buttonText": "Protect muscle on iPhone"
    }
  },
  {
    "slug": "type-2-diabetes-prediabetes",
    "title": "Ketoplate for Type 2 Diabetes & Prediabetes: Planning Low-Carb Weeks With Your Doctor",
    "targetAudience": "Adults managing type 2 diabetes, prediabetes, or severe metabolic insulin resistance",
    "subtitle": "A carb cap that every planned day stays under, so the eating plan you agree with your care team is easy to follow at home.",
    "category": "Clinical Metabolic Health",
    "readingTime": "8 min read",
    "heroMetrics": [
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      },
      {
        "label": "Carbs shown for",
        "value": "Every meal"
      },
      {
        "label": "Recipes",
        "value": "150+ keto"
      }
    ],
    "painPoints": [
      {
        "title": "The Rollercoaster of Reactive Hypoglycemia",
        "description": "Carbohydrate-rich meals trigger exaggerated insulin spikes followed by rapid blood sugar crashes to 60 mg/dL, causing intense shakiness, brain fog, and panic eating."
      },
      {
        "title": "Hidden Starches in Commercial Diabetic Foods",
        "description": "Packaged diabetic snacks frequently utilize maltitol, modified starches, and tapioca fiber that cause massive CGM glucose spikes despite claiming to be sugar-free."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Hard Mathematical Carb Ceilings",
        "description": "Ketoplate plans every day under 20g net carbs, with the carbs in each meal shown, so you know what you're eating before you eat it."
      },
      {
        "title": "Zero-Tolerance Sweetener Filtering",
        "description": "Ketoplate's recipes are built from whole ingredients rather than packaged 'keto' products, and their net carbs are worked out from those ingredients."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Morning Glycemic Anchor",
        "dish": "Pasture-Raised Eggs Scrambled with Baby Spinach in Grass-Fed Ghee",
        "macros": "28g P · 22g F · 1.2g NC",
        "prepTime": "6 mins"
      },
      {
        "mealName": "Midday Blood Sugar Anchor",
        "dish": "Grilled Grass-Fed Beef Patties with Sliced Avocado & Romaine Wraps",
        "macros": "44g P · 28g F · 2.1g NC",
        "prepTime": "5 mins (carryover)"
      },
      {
        "mealName": "Evening Insulin-Spike-Free Dinner",
        "dish": "Wild Sockeye Salmon with Steamed Asparagus & Extra Virgin Olive Oil",
        "macros": "46g P · 24g F · 2.8g NC",
        "prepTime": "15 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "The Virta Health Paradigm and Carbohydrate Restriction",
        "body": [
          "Landmark multi-year clinical trials published by Virta Health and Indiana University demonstrate that sustained nutritional ketosis (<30g total carbs) achieves type 2 diabetes reversal in over 53% of adherent patients, drastically reducing or eliminating exogenous insulin.",
          "Carbohydrates are the primary dietary stimulus for insulin secretion. When a diabetic patient restricts carbohydrates, the demand on exhausted pancreatic beta cells drops immediately.",
          "Fasting blood glucose normalizes, hepatic gluconeogenesis slows, and serum HbA1c glides downward without the danger of medication-induced hypoglycemic crashes."
        ],
        "pullquote": "Nutritional ketosis reduces beta-cell strain, stabilizing blood glucose curves within 72 hours."
      },
      {
        "heading": "Why 'Diabetic Exchanges' and Carbs-per-Meal Fail",
        "body": [
          "Conventional diabetic dietary guidelines often recommend '45 to 60 grams of healthy carbs per meal.' For an individual with severe insulin resistance, this represents 180 grams of glucose that their body cannot dispose of efficiently.",
          "The patient is forced to inject escalating doses of insulin to force glucose into already hyper-saturated liver and fat cells, driving non-alcoholic fatty liver disease and weight gain.",
          "Ketoplate takes the carbohydrate-restriction approach: by default it plans every day under 20g of net carbs."
        ]
      },
      {
        "heading": "Eliminating Hidden Excipient Spikes",
        "body": [
          "Commercial low-sugar foods routinely cut corners using maltitol (GI: 35–52) and corn maltodextrin (GI: 110). On a continuous glucose monitor (CGM), these chemicals produce glycemic curves indistinguishable from pure table sugar.",
          "Ketoplate's recipes lean on proteins, leafy greens, other non-starchy vegetables and natural fats."
        ]
      }
    ],
    "faq": [
      {
        "question": "Should I consult my endocrinologist before starting Ketoplate?",
        "answer": "Yes. Because restricting net carbs below 20g rapidly lowers blood sugar, medications such as insulin and sulfonylureas often require prompt clinical de-escalation to prevent hypoglycemia."
      },
      {
        "question": "How does Ketoplate handle the Dawn Phenomenon?",
        "answer": "Ketoplate plans every meal, dinner included, under your day's carb cap. The dawn phenomenon varies from person to person, so ask your doctor how to read your morning numbers."
      }
    ],
    "cta": {
      "eyebrow": "GLYCEMIC STABILITY",
      "title": "Stabilize your blood glucose with precision meal planning.",
      "description": "Ketoplate plans whole-food keto meals with every day under 20g net carbs, on your iPhone. If you take medicine for diabetes, check with your doctor first.",
      "buttonText": "Plan glycemic stability on iPhone"
    }
  },
  {
    "slug": "endurance-athletes",
    "title": "Ketoplate for Endurance Athletes: Keto Meals Around Long Training Weeks",
    "targetAudience": "Marathon runners, ultra-distance trail runners, cyclists, and Ironman triathletes",
    "subtitle": "If you train on keto, the hard part is eating enough. A planned week with real portions keeps food from becoming another training variable.",
    "category": "Athletic Performance",
    "readingTime": "8 min read",
    "heroMetrics": [
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      },
      {
        "label": "Activity levels",
        "value": "4"
      },
      {
        "label": "Electrolytes shown",
        "value": "Na \u00b7 K \u00b7 Mg"
      }
    ],
    "painPoints": [
      {
        "title": "The 2,000-Calorie Glycogen Wall",
        "description": "The human body can only store ~2,000 calories of liver and muscle glycogen. At mile 20 of a marathon, glycogen runs dry, causing the dreaded systemic athletic 'bonk.'"
      },
      {
        "title": "GI Distress from Sugary Gels",
        "description": "Chugging 60g to 90g of maltodextrin gels per hour during long events frequently causes severe gastric cramping, nausea, and emergency porta-potty stops."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Metabolic Fat-Adaptation Protocols",
        "description": "Ketoplate plans keto meals sized to your activity level, with every day under your carb cap, so your training sits on a steady keto base."
      },
      {
        "title": "Precision Mineral & Plasma Support",
        "description": "Athletes can lose a lot of sodium in heavy sweat. Ketoplate shows the sodium, potassium and magnesium in your planned meals during your first weeks, so you can see what to add on training days."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Pre-Training Aerobic Anchor",
        "dish": "Whole Eggs Fried in Grass-Fed Tallow with Avocado Flakes & Flake Salt",
        "macros": "26g P · 32g F · 1.5g NC",
        "prepTime": "8 mins"
      },
      {
        "mealName": "Post-Workout Glycogen Recovery",
        "dish": "Wild Albacore Tuna Salad with Olive Oil Mayo, Celery & Pumpkin Seeds",
        "macros": "46g P · 22g F · 2g NC",
        "prepTime": "5 mins (0 cook)"
      },
      {
        "mealName": "Evening Mitochondrial Rebuilding",
        "dish": "Grilled Grass-Fed Flank Steak with Roasted Broccolini in Beef Drippings",
        "macros": "52g P · 34g F · 3.5g NC",
        "prepTime": "18 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "The Mathematics of Human Energy Reservoirs",
        "body": [
          "Even a razor-lean 150-pound athlete with 10% body fat carries 15 pounds of adipose tissue — representing over 50,000 calories of usable stored energy.",
          "Compare this to muscle glycogen, which caps out at roughly 450 to 500 grams (1,800 to 2,000 calories). High-carbohydrate runners are trapped in a fragile metabolic model: they burn sugar rapidly, run out of fuel within two hours, and must continuously shovel sugary gels into an irritated digestive tract.",
          "By undergoing keto adaptation, the athlete taps into their 50,000-calorie fuel tank, turning aerobic endurance into an effortless, bonk-free physiological state."
        ],
        "pullquote": "A fat-adapted runner carries 50,000 calories of fuel on their body, completely eliminating the marathon bonk."
      },
      {
        "heading": "Upregulating CPT-1 and Mitochondrial Density",
        "body": [
          "In the FASTER trial led by Dr. Jeff Volek, keto-adapted elite endurance runners demonstrated peak fat oxidation rates averaging 1.54 grams per minute — more than double the rate of high-carb athletes (0.67 g/min).",
          "This adaptation is driven by the upregulation of Carnitine Palmitoyltransferase-1 (CPT-1), the enzymatic shuttle that pulls long-chain fatty acids into mitochondria for beta-oxidation.",
          "Ketoplate shows protein, fat and carbs for every meal, so you can see where your fat comes from."
        ]
      },
      {
        "heading": "The Electrolyte Replacement Mandate",
        "body": [
          "The number one reason endurance athletes fail on keto is not lack of carbohydrates; it is sodium deficiency. Low baseline insulin accelerates renal sodium clearance.",
          "When you add 90 minutes of Zone 2 running in warm weather, blood plasma volume shrinks rapidly, resulting in elevated heart rate and heavy legs.",
          "On heavy training days, add salt or broth on top of the plan; Ketoplate's electrolytes card shows what your planned meals already provide."
        ]
      }
    ],
    "faq": [
      {
        "question": "How long does full keto fat-adaptation take for runners?",
        "answer": "While blood ketones elevate within 48 hours, full mitochondrial remodeling and recovery of peak aerobic pace requires 6 to 10 weeks of strict compliance."
      },
      {
        "question": "Can I use Targeted Keto (TKD) for high-intensity intervals?",
        "answer": "Ketoplate plans every day under your carb cap and doesn't plan pre-workout carbs. If you follow a targeted keto approach, add those carbs around training yourself and keep in mind the app won't count them unless you log them."
      }
    ],
    "cta": {
      "eyebrow": "ENDURANCE NUTRITION",
      "title": "Fuel endurance training on iPhone without bonking.",
      "description": "Ketoplate plans keto meals sized to your activity level, with every day under your carb cap, to support steady training.",
      "buttonText": "Plan athletic keto on iPhone"
    }
  },
  {
    "slug": "strength-training-bodybuilders",
    "title": "Ketoplate for Strength Training: Enough Protein on Keto",
    "targetAudience": "Powerlifters, bodybuilders, and heavy resistance trainees building muscle on low-carb",
    "subtitle": "Choose Build muscle at setup and Ketoplate plans more protein and a small calorie surplus, while every day stays under your carb cap.",
    "category": "Hypertrophy & Strength",
    "readingTime": "8 min read",
    "heroMetrics": [
      {
        "label": "Protein target on keto",
        "value": "1.8g per kg"
      },
      {
        "label": "Goals",
        "value": "Lose \u00b7 Maintain \u00b7 Build"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The Myth of Low-Protein Keto",
        "description": "Old-school epilepsy keto protocols mandated 80% fat and minimal protein out of an unfounded fear that gluconeogenesis converts protein into sugar. Bodybuilders following this lose significant muscle."
      },
      {
        "title": "Premature Fullness from Excess Dietary Fat",
        "description": "Drinking butter coffee and eating fat bombs fills caloric allowances without providing the critical essential amino acids required for myofibrillar protein synthesis."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Unyielding 1.8g/kg Protein Floors",
        "description": "Ketoplate sets protein first, from your body weight, and the 'Build muscle' goal adds a small calorie surplus."
      },
      {
        "title": "Leucine-Optimized Recipe Selection",
        "description": "Every planned dinner and lunch provides 35g to 50g of complete animal protein (rich in leucine, isoleucine, and valine) to trigger maximum mTORC1 anabolic signaling."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Pre-Lift Anabolic Anchor",
        "dish": "Whole Eggs Scrambled with Smoked Salmon & Flake Salt",
        "macros": "36g P · 18g F · 1g NC",
        "prepTime": "6 mins"
      },
      {
        "mealName": "Post-Workout Recovery Anchor",
        "dish": "Grilled Chicken Breast with Crushed Avocado & Extra Virgin Olive Oil",
        "macros": "52g P · 20g F · 2.5g NC",
        "prepTime": "4 mins (carryover)"
      },
      {
        "mealName": "Evening Myofibrillar Rebuilding",
        "dish": "Seared 90/10 Lean Ground Beef Patties with Steamed Asparagus Spears",
        "macros": "54g P · 26g F · 2g NC",
        "prepTime": "14 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "Debunking the Gluconeogenesis Myth",
        "body": [
          "For years, keto forums warned lifters: 'Do not eat too much protein, or gluconeogenesis will kick you out of ketosis.' This is biochemically false.",
          "Gluconeogenesis is a demand-driven physiological process, not a supply-driven overflow pipe. The liver converts amino acids into glucose at a slow, tightly regulated rate governed by glucagon and hepatic enzymes — only when systemic glucose is needed.",
          "Consuming 180 grams of protein on a sub-20g net carb diet does not spike blood sugar; it preserves nitrogen balance, accelerates myofibrillar repair, and optimizes body composition."
        ],
        "pullquote": "Gluconeogenesis is demand-driven, not supply-driven. Eating high protein will not kick you out of ketosis."
      },
      {
        "heading": "The Leucine Trigger and mTOR Activation",
        "body": [
          "To stimulate Muscle Protein Synthesis (MPS), a lifter must deliver at least 2.7g to 3.2g of leucine per meal. High-quality animal proteins (beef, eggs, poultry, wild fish) contain 8% to 10% leucine by weight.",
          "Eating 40 grams of beef delivers approximately 3.6g of leucine, triggering intracellular mTORC1 phosphorylation and initiating translation initiation factors for protein synthesis.",
          "Ketoplate shows the protein in every meal, so you can see each one pulls its weight."
        ]
      },
      {
        "heading": "Intracellular Hydration and Glycogen Recovery",
        "body": [
          "Keto athletes frequently confuse glycogen depletion with intracellular water loss. Without adequate sodium and potassium, muscles look flat and intra-set pump is diminished.",
          "Salt matters more on keto, and more again when you train. Ketoplate's electrolytes card shows the sodium and potassium in your planned meals, so you can see what to add."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can I build muscle on keto without eating carbs?",
        "answer": "Yes. Resistance training provides the mechanical tension signal for hypertrophy, and dietary protein provides the amino acids. Carbs are not chemically required for muscle protein synthesis."
      },
      {
        "question": "Does Ketoplate support eating in a surplus?",
        "answer": "Yes. Choose 'Lose weight', 'Stay where I am' or 'Build muscle'. Build muscle adds protein and a small calorie surplus; every goal keeps the days under your carb cap."
      }
    ],
    "cta": {
      "eyebrow": "STRENGTH & HYPERTROPHY",
      "title": "Hit your physiological protein floor on iPhone.",
      "description": "Ketoplate plans keto meals with protein set from your body weight and every day under 20g net carbs.",
      "buttonText": "Plan lifting macros on iPhone"
    }
  },
  {
    "slug": "couples-mixed-diet-households",
    "title": "Ketoplate for Couples & Families: Multi-Portion Batching When Only One Person Is Keto",
    "targetAudience": "Couples and families where one partner eats low-carb and others eat standard diets",
    "subtitle": "Set your household size and the shopping list scales to it, so one keto dinner can feed the whole table.",
    "category": "Household Economics",
    "readingTime": "4 min read",
    "heroMetrics": [
      {
        "label": "Shopping list scales to",
        "value": "1\u20138 people"
      },
      {
        "label": "Shopping lists a week",
        "value": "1"
      },
      {
        "label": "Your targets",
        "value": "Yours alone"
      }
    ],
    "painPoints": [
      {
        "title": "The Exhaustion of Cooking Two Dinners",
        "description": "Cooking a low-carb dinner for yourself and a separate pasta or rice meal for your spouse or children doubles kitchen prep, doubles pan washing, and causes resentment."
      },
      {
        "title": "Household Grocery Fragmentation",
        "description": "Buying specialized 'keto foods' alongside standard groceries results in inflated supermarket bills and half-eaten items spoiling across crowded refrigerator shelves."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Modular Base-Protein Architecture",
        "description": "Ketoplate's dinners are real food, like roast chicken with vegetables, that a non-keto partner can happily eat, with a side of rice or potatoes if they want."
      },
      {
        "title": "Multi-Portion Scalability",
        "description": "Tell Ketoplate how many people you cook for (1 to 8) and the shopping list scales to match. Your own calorie and macro targets stay yours alone."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Universal Family Core",
        "dish": "Garlic Butter Pan-Seared Salmon with Roasted Broccolini",
        "macros": "46g P · 28g F · 3g NC (for keto partner)",
        "prepTime": "18 mins (One Skillet)"
      },
      {
        "mealName": "Non-Keto Household Add-On",
        "dish": "Steamed Jasmine Rice or Sliced Sourdough (Modular side)",
        "macros": "Add-on for spouse/kids cooked concurrently",
        "prepTime": "+0 active mins"
      },
      {
        "mealName": "Next-Day Shared Lunch",
        "dish": "Cold Flaked Salmon Caesar Salad with Shaved Parmesan",
        "macros": "42g P · 24g F · 2g NC",
        "prepTime": "3 mins (carryover)"
      }
    ],
    "contentSections": [
      {
        "heading": "The Modular Plate Philosophy",
        "body": [
          "The fastest way to fail a dietary lifestyle is creating friction with the people you live with. If adopting keto means telling your partner they can never eat pasta again, or cooking two separate meals every night, the diet will not survive past month two.",
          "The practical solution is meals everyone eats: protein and vegetables. Ketoplate's dinners are built around dishes like braised beef, roast chicken and sautéed greens that a whole table can share.",
          "Carbohydrates become an optional satellite side: your partner boils a pot of pasta or bakes potatoes, while your plate remains strictly sub-5g net carbs. One stove, one cook session, zero friction."
        ],
        "pullquote": "Cook one universal meal. Make carbohydrates a modular side dish for non-keto family members."
      },
      {
        "heading": "Consolidating the Household Grocery Receipt",
        "body": [
          "By aligning 90% of your grocery cart around shared staple ingredients — eggs, chicken, beef, butter, olive oil, greens — your household shopping list remains compact and economical.",
          "Ketoplate sorts your ingredients by supermarket aisle, so the weekly shop is one ordinary trip."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can Ketoplate scale the shopping for 2 or 4 people?",
        "answer": "Yes. Set how many people you cook for, from 1 to 8, and Ketoplate scales the shopping list. Recipe portions and your macro targets stay sized for you."
      },
      {
        "question": "How do we handle shared leftovers?",
        "answer": "Ketoplate plans leftovers in, so a dinner you cook once comes back later in the week; how you share or pack those portions is up to you."
      }
    ],
    "cta": {
      "eyebrow": "FAMILY MEAL PLANNING",
      "title": "Cook one dinner for the entire household on iPhone.",
      "description": "Ketoplate plans whole-food keto meals for you, and the shopping list scales for everyone you cook for.",
      "buttonText": "Plan family keto on iPhone"
    }
  },
  {
    "slug": "budget-conscious-dieters",
    "title": "Ketoplate for Budget-Conscious Dieters: Whole-Food Keto Without Waste",
    "targetAudience": "Students, thrifty meal planners, and dieters seeking maximum protein per grocery dollar",
    "subtitle": "One list for the whole week, grouped by aisle, plus leftovers you can plan on, so less of what you buy goes in the bin.",
    "category": "Household Economics",
    "readingTime": "5 min read",
    "heroMetrics": [
      {
        "label": "Shopping lists a week",
        "value": "1"
      },
      {
        "label": "Aisles on the list",
        "value": "7"
      },
      {
        "label": "Leftovers",
        "value": "Planned in"
      }
    ],
    "painPoints": [
      {
        "title": "The $14 'Keto Convenience Snack' Trap",
        "description": "Buying commercial keto protein bars, almond flour cookies, and MCT oil powders causes weekly grocery bills to surge past $160 without adding real nutritional value."
      },
      {
        "title": "Perishable Food Waste in the Crisper",
        "description": "Buying ingredients without a strict calendar schedule leads to throwing away $35 of spoiled produce and proteins every single Sunday."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Unit-Cost Protein Optimization",
        "description": "Ketoplate's recipes are built from ordinary supermarket ingredients like eggs, chicken thighs, canned fish and ground beef, not specialty products."
      },
      {
        "title": "Shared Combinatorial Ingredient Schedules",
        "description": "Every perishable vegetable bought is scheduled across multiple meals so 100% of your grocery cart is consumed before anything reaches its expiration date."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Thrifty Morning Anchor",
        "dish": "3 Large Pasture Eggs Scrambled in Butter with Flake Salt",
        "macros": "21g P · 18g F · 1g NC · ($0.90)",
        "prepTime": "4 mins"
      },
      {
        "mealName": "High-Protein Pocket Lunch",
        "dish": "Canned Wild Sardines with Mustard & Cucumber Slices",
        "macros": "28g P · 14g F · 1.5g NC · ($1.45)",
        "prepTime": "2 mins (0 cook)"
      },
      {
        "mealName": "Comfort Budget Dinner",
        "dish": "Crispy Baked Bone-In Chicken Thighs with Roasted Cabbage Wedges",
        "macros": "44g P · 26g F · 3.5g NC · ($2.30)",
        "prepTime": "30 mins (5 active)"
      }
    ],
    "contentSections": [
      {
        "heading": "The Myth of the Expensive Keto Diet",
        "body": [
          "Mainstream media often portrays keto as an elitist diet of $32-a-pound grass-fed ribeyes and organic macadamia nuts. In reality, some of the most nutrient-dense foods on Earth are among the cheapest items in the grocery store.",
          "A 30-egg flat costs roughly $6.00 and provides 180 grams of complete protein with essential choline and vitamins. Bone-in, skin-on chicken thighs frequently retail for $1.99/lb. Canned wild fish costs under $1.50 per tin.",
          "When you base your diet on whole, unbranded foundation staples, your cost per day for 130g of protein and single-digit net carbs is under $8.00."
        ],
        "pullquote": "Keto is only expensive when you buy packaged foods imitating the junk you are trying to quit."
      },
      {
        "heading": "Eliminating Food Waste Returns $1,800 a Year",
        "body": [
          "The average American household discards 31% of purchased food. When people shop without an exact combinatorial plan, they buy ingredients that sit forgotten in the crisper drawer.",
          "Ketoplate helps by planning leftovers in and putting the whole week on one list, rounded to the packs you'll buy, so less ends up in the bin."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can I eat organic on a tight keto budget?",
        "answer": "Yes. Use the 'Clean 15' guidelines: conventional eggs, butter, and cabbage have minimal pesticide residues, allowing you to allocate budget toward higher-priority proteins."
      },
      {
        "question": "Does Ketoplate generate a shopping list that groups items by store section?",
        "answer": "Yes. Ketoplate puts every recipe into one shopping list sorted by aisle and rounded to the packs you'll buy, and you can share it."
      }
    ],
    "cta": {
      "eyebrow": "THRIFTY MEAL PLANNING",
      "title": "Cut your low-carb grocery bill in half on iPhone.",
      "description": "Ketoplate plans whole-food keto meals and gives you one aisle-by-aisle shopping list on your iPhone.",
      "buttonText": "Plan budget keto on iPhone"
    }
  },
  {
    "slug": "adhd-decision-fatigue",
    "title": "Ketoplate for ADHD & Executive Dysfunction: Removing Daily Kitchen Decision Fatigue",
    "targetAudience": "Neurodivergent adults, individuals with ADHD, and anyone overwhelmed by meal prep steps",
    "subtitle": "The week is decided once. Each evening there is one recipe, already chosen, with steps you can follow one at a time.",
    "category": "Cognitive Lifestyle",
    "readingTime": "3 min read",
    "heroMetrics": [
      {
        "label": "Days planned at once",
        "value": "7"
      },
      {
        "label": "Cook mode",
        "value": "One step at a time"
      },
      {
        "label": "Food diary to keep",
        "value": "None"
      }
    ],
    "painPoints": [
      {
        "title": "The Multi-Step Executive Function Trap",
        "description": "Traditional cooking requires 12 micro-decisions: finding recipes, checking ingredients, timing cooking pans, and logging macros. For ADHD minds, this triggers overwhelming task paralysis."
      },
      {
        "title": "The Produce Forgetting Cycle",
        "description": "Out of sight is out of mind. Vegetables placed in crisper drawers cease to exist until they rot, triggering cycles of shame and food waste."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Single-Decision Weekly Generation",
        "description": "Answer the questions once and Ketoplate builds the whole week, with each recipe in cook mode as one step at a time."
      },
      {
        "title": "Ultra-Short 4-Step Recipes",
        "description": "Every recipe is stripped of culinary complexity: maximum 4 steps, minimal dishes, and zero simultaneous multi-pan juggling."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Zero-Decision Morning",
        "dish": "Cold Pre-Boiled Eggs with Flake Salt & Sliced Cheddar",
        "macros": "26g P · 22g F · 1g NC",
        "prepTime": "1 min"
      },
      {
        "mealName": "Grab-and-Go Lunch",
        "dish": "Sliced Deli Turkey Rollups with Avocado Mayo",
        "macros": "34g P · 16g F · 1.5g NC",
        "prepTime": "2 mins"
      },
      {
        "mealName": "One-Pan Dinner Anchor",
        "dish": "Sheet-Pan Sausage Links & Roasted Green Beans",
        "macros": "38g P · 32g F · 3g NC",
        "prepTime": "20 mins (3 active)"
      }
    ],
    "contentSections": [
      {
        "heading": "Engineering the Kitchen for Low Executive Function",
        "body": [
          "For individuals with ADHD, hunger is often ignored until it becomes an urgent crisis. When blood sugar drops, the cognitive capacity to plan a complex low-carb dinner vanishes, leading to fast-food binges.",
          "Ketoplate takes the deciding away. Open the app, see what's next today, and follow the recipe one step at a time.",
          "By limiting active cookware to a single sheet pan or cast-iron skillet, cleanup friction is minimized, preventing dirty pans from piling up in the sink for days."
        ],
        "pullquote": "Remove the micro-decisions. One tap plans your week; four steps make your dinner."
      }
    ],
    "faq": [
      {
        "question": "Can I repeat the same 3 favorite meals every week?",
        "answer": "Yes. Lock the meals you like so they stay when you rebuild the days ahead, and swap the ones you don't."
      }
    ],
    "cta": {
      "eyebrow": "LOW-FRICTION NUTRITION",
      "title": "End kitchen decision paralysis on iPhone.",
      "description": "Ketoplate plans your keto week for you, with cook mode one step at a time and no macro tracking to do.",
      "buttonText": "Simplify dinner on iPhone"
    }
  },
  {
    "slug": "shift-workers-night-shifts",
    "title": "Ketoplate for Shift Workers: Keto on Erratic Schedules & Night Shifts",
    "targetAudience": "Nurses, physicians, paramedics, police officers, and overnight logistics workers",
    "subtitle": "Two or three meals a day, make-ahead flags, and leftovers you can carry, planned around the days you actually have.",
    "category": "Occupational Health",
    "readingTime": "4 min read",
    "heroMetrics": [
      {
        "label": "Days planned at once",
        "value": "7"
      },
      {
        "label": "Leftovers",
        "value": "Planned in"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The 3:00 AM Vending Machine Trap",
        "description": "When exhaustion hits during a 12-hour night shift, the breakroom vending machine full of high-carb candy and chips is often the only available food, causing insulin spikes and circadian disruption."
      },
      {
        "title": "Erratic Sleep and Digestion Desynchrony",
        "description": "Eating heavy meals right before sleeping at 8:00 AM disrupts melatonin, impairs deep sleep, and worsens insulin resistance caused by circadian rhythm inversion."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Portable Grab-and-Go Shift Slots",
        "description": "Ketoplate plans leftovers in, so some meals are already cooked and ready to pack."
      },
      {
        "title": "Pre-Sleep Light Meal Sequencing",
        "description": "Ketoplate plans your meals for each day; when you eat them around a shift is up to you, and the carbs stay under your cap either way."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Pre-Shift Anchor (5:30 PM)",
        "dish": "Seared Grass-Fed Beef Patties with Steamed Broccoli & Herb Butter",
        "macros": "48g P · 32g F · 3g NC",
        "prepTime": "12 mins"
      },
      {
        "mealName": "Mid-Shift Tactical Fuel (2:00 AM)",
        "dish": "Hard-Boiled Eggs, Smoked Salmon Strips & Sliced Cucumbers",
        "macros": "32g P · 18g F · 1.5g NC",
        "prepTime": "3 mins (packable)"
      },
      {
        "mealName": "Pre-Sleep Wind-Down (8:00 AM)",
        "dish": "Magnesium-Rich Bone Broth with Collagen Peptides & Pinch of Sea Salt",
        "macros": "18g P · 2g F · 0g NC",
        "prepTime": "2 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "Managing Insulin Sensitivity During Circadian Misalignment",
        "body": [
          "Human metabolic biology is inherently circadian. Insulin sensitivity is naturally highest in the morning and lowest in the middle of the night.",
          "When a night-shift nurse consumes 70 grams of carbohydrates at 3:00 AM, the glucose spike remains elevated twice as long as it would during daytime hours, accelerating abdominal fat storage and systemic inflammation.",
          "Maintaining nutritional ketosis on night shifts provides a biological shield: because keto meals rely on fat and protein rather than glucose, the absence of nighttime insulin sensitivity ceases to be a liability. Energy remains completely flat from 7:00 PM to 7:00 AM."
        ],
        "pullquote": "Keto is the ultimate night-shift defense: zero carbs means nighttime insulin resistance cannot hurt you."
      },
      {
        "heading": "Protecting Daytime Sleep Architecture",
        "body": [
          "Eating a large, heavy meal immediately before climbing into bed at 8:00 AM elevates core body temperature and forces gastrointestinal motility, disrupting slow-wave deep sleep.",
          "Plan your biggest meal before your shift and keep the one before daytime sleep lighter. Ketoplate doesn't schedule meal times, but you can eat the day's planned meals in whatever order suits your shift."
        ]
      }
    ],
    "faq": [
      {
        "question": "How do I transition my meal schedule between night shifts and off days?",
        "answer": "Use an intermittent fasting bridge: on your transition day, fast until early afternoon, then resume standard daytime keto dinner to synchronize with family life."
      }
    ],
    "cta": {
      "eyebrow": "SHIFT WORK NUTRITION",
      "title": "Master 12-hour shifts on iPhone with zero brain fog.",
      "description": "Ketoplate plans keto meals you can cook ahead and carry, with every day under your carb cap, on your iPhone.",
      "buttonText": "Plan shift keto on iPhone"
    }
  },
  {
    "slug": "keto-beginners",
    "title": "Ketoplate for Keto Beginners: Your First Weeks Without a Food Diary",
    "targetAudience": "First-time keto dieters terrified of carb math, the keto flu, and tracking friction",
    "subtitle": "New to keto? Avo asks a few questions, then plans a week under 20g net carbs a day. No barcode scanning, no carb math.",
    "category": "Beginner Foundations",
    "readingTime": "3 min read",
    "heroMetrics": [
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      },
      {
        "label": "Net carb math to do",
        "value": "None"
      },
      {
        "label": "Barcodes to scan",
        "value": "0"
      }
    ],
    "painPoints": [
      {
        "title": "The Confusion of Net vs. Total Carbs",
        "description": "Beginners get paralyzed trying to figure out which fibers to subtract, whether sugar alcohols count, and why their barcode scanner says negative carbohydrates."
      },
      {
        "title": "The Week-One Headache and Dizziness",
        "description": "Dumping 3,000mg of sodium through rapid kidney natriuresis causes severe 'keto flu' that makes 50% of beginners quit within 96 hours."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Pre-Calculated Verified Recipes",
        "description": "Every recipe in Ketoplate has its net carbs worked out from its ingredients, so you never calculate or subtract anything yourself."
      },
      {
        "title": "Built-In Mineral Guidance",
        "description": "In your first weeks, Ketoplate shows the sodium, potassium and magnesium in your planned meals, so you can top up and help keep keto flu at bay."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Day 1 Beginner Breakfast",
        "dish": "Pasture Eggs Scrambled in Butter with Avocado & Sea Salt",
        "macros": "22g P · 24g F · 1.5g NC",
        "prepTime": "5 mins"
      },
      {
        "mealName": "Day 1 Easy Lunch",
        "dish": "Cold Roast Chicken Thighs over Baby Spinach with Olive Oil Dressing",
        "macros": "38g P · 22g F · 2g NC",
        "prepTime": "3 mins"
      },
      {
        "mealName": "Day 1 Satisfying Dinner",
        "dish": "Seared Beef Patties with Melted Cheddar & Sautéed Green Beans",
        "macros": "44g P · 30g F · 3g NC",
        "prepTime": "15 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "Why Starting Keto with a Food Diary Is a Mistake",
        "body": [
          "Most beginners download a calorie tracker, go to the grocery store, and try to figure out what to eat as they go. By day four, they scan a protein bar that secretly contains maltitol, get kicked out of ketosis, suffer a headache, and give up.",
          "Ketoplate takes the opposite approach: planning first. You don't log anything after the fact. Ketoplate gives you the week of meals and the shopping list, and handles the carb math.",
          "You simply cook simple, delicious real food and let your body adapt to burning fat."
        ],
        "pullquote": "Do not start keto with a food diary. Start with an upfront plan that guarantees success."
      }
    ],
    "faq": [
      {
        "question": "Do I need to buy expensive ketone testing meters?",
        "answer": "No. If your daily meals are mathematically verified under 20g of net carbohydrates, your body has no physiological choice but to enter ketosis within 48 to 72 hours."
      }
    ],
    "cta": {
      "eyebrow": "BEGINNER ONBOARDING",
      "title": "Start your first 30 days of keto on iPhone.",
      "description": "Ketoplate handles the carb math and the shopping list, so you can start keto without a daily food diary.",
      "buttonText": "Start beginner keto on iPhone"
    }
  },
  {
    "slug": "intermittent-fasters",
    "title": "Ketoplate for Intermittent Fasting: Two Meals a Day Under Your Cap",
    "targetAudience": "Practitioners of 16:8, 18:6, or 20:4 time-restricted eating seeking high-protein density",
    "subtitle": "Pick two meals a day and Ketoplate fits your protein and calories into them, with every day still under your carb cap.",
    "category": "Fasting & Longevity",
    "readingTime": "4 min read",
    "heroMetrics": [
      {
        "label": "Meals a day",
        "value": "2, 3 or 3 + 2 snacks"
      },
      {
        "label": "Protein target on keto",
        "value": "1.8g per kg"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The Protein Compression Problem",
        "description": "Fitting 130g of protein and 1,800 calories into a 6-hour feeding window often causes uncomfortable stomach fullness, leading people to under-eat vital amino acids."
      },
      {
        "title": "Breaking the Fast with the Wrong Macros",
        "description": "Breaking a 16-hour fast with high-fat, high-carb foods causes extreme reactive hypoglycemia, leaving you sleepy and groggy at 1:30 PM."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Biphasic Asymmetric Caloric Budgeting",
        "description": "Choose two meals a day and Ketoplate plans your calories, protein and carbs across those two meals."
      },
      {
        "title": "Leucine-Dense Whole Foods",
        "description": "Using compact, highly bioavailable proteins (salmon, lean beef, eggs) ensures you breach the 3g leucine threshold twice daily without overwhelming stomach capacity."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Fast-Breaker (12:00 PM)",
        "dish": "Seared Chicken Breast over Mixed Greens with Avocado & Apple Cider Vinaigrette",
        "macros": "48g P · 18g F · 2.5g NC",
        "prepTime": "8 mins"
      },
      {
        "mealName": "Dinner Anchor (6:30 PM)",
        "dish": "Grass-Fed Ribeye with Roasted Cauliflower Florets in Garlic Herb Butter",
        "macros": "54g P · 38g F · 3g NC",
        "prepTime": "18 mins"
      },
      {
        "mealName": "Fasting Window (7:00 PM – 12:00 PM)",
        "dish": "Black Coffee, Mineral Water & Electrolyte Salts",
        "macros": "0g P · 0g F · 0g NC",
        "prepTime": "0 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "The Synergistic Power of Ketosis and Fasting",
        "body": [
          "When a standard high-carbohydrate dieter fasts for 16 hours, the first 12 hours are spent merely depleting hepatic glycogen. Only in the final 4 hours does AMPK activate and fat burning begin.",
          "In a keto-adapted individual, glycogen is already minimized. The moment your last meal digests, your body enters deep fasting physiology: autophagy accelerates, cellular recycling begins, and insulin remains at baseline.",
          "However, compressing your food into two meals requires deliberate volumetric planning so you do not under-consume essential electrolytes and protein."
        ],
        "pullquote": "Fasting while already keto-adapted accelerates cellular autophagy from hour four instead of hour twelve."
      },
      {
        "heading": "Two Meals: A Lighter First, A Larger Second",
        "body": [
          "Eating 65 grams of protein alongside 50 grams of rich fat at 12:00 PM will send blood rushing to your digestive tract, causing an afternoon energy slump.",
          "A common pattern is a moderate first meal to break the fast and a larger dinner. Ketoplate plans two meals a day if you choose it; when you eat them is up to you."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can I do OMAD (One Meal a Day) with Ketoplate?",
        "answer": "Ketoplate plans two or three meals a day (or three plus two snacks). It doesn't plan one-meal days."
      }
    ],
    "cta": {
      "eyebrow": "FASTING PROTOCOLS",
      "title": "Sync your keto meals with your fasting timer on iPhone.",
      "description": "Ketoplate plans two meals a day if you choose it, with every day under your carb cap, on your iPhone.",
      "buttonText": "Plan fasting keto on iPhone"
    }
  },
  {
    "slug": "dairy-free-keto",
    "title": "Ketoplate for Dairy-Free Keto: Keto Without Butter, Cream or Cheese",
    "targetAudience": "Dieters with lactose intolerance, casein sensitivity, or autoimmune inflammation",
    "subtitle": "Leave out dairy at setup and Ketoplate plans without cheese, cream, butter or ghee, cooking with olive, avocado and coconut oil instead.",
    "category": "Allergen & Autoimmune",
    "readingTime": "3 min read",
    "heroMetrics": [
      {
        "label": "Allergens you can leave out",
        "value": "10"
      },
      {
        "label": "Dairy, ghee included",
        "value": "Left out on request"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The Cheese-Heavy Keto Stereotype",
        "description": "Standard keto recipes smother everything in cheddar, cream cheese, and heavy whipping cream, causing acne, gut inflammation, and sinus congestion in dairy-sensitive dieters."
      },
      {
        "title": "Difficulty Hitting Fat Targets Cleanly",
        "description": "Removing dairy often leaves dieters wondering where to get healthy cooking fats without relying on toxic industrial seed oils."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "100% Dairy-Free Exclusion Filter",
        "description": "Leave out dairy and Ketoplate plans no recipe with butter, ghee, cream, cheese or yogurt. Meals cook with olive oil, avocado oil and coconut oil instead."
      },
      {
        "title": "Whole-Food Calcium Sources",
        "description": "Ensures trace mineral and calcium needs are met through wild bone-in canned salmon, dark leafy greens, sesame seeds, and rich bone broths."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Clean Dairy-Free Breakfast",
        "dish": "Pasture-Raised Eggs Fried in Grass-Fed Beef Tallow with Avocado Slices",
        "macros": "24g P · 28g F · 1.5g NC",
        "prepTime": "6 mins"
      },
      {
        "mealName": "Rich Plant-Lipid Lunch",
        "dish": "Wild Tuna Salad with Cold-Pressed Avocado Oil Mayo & Capers",
        "macros": "36g P · 18g F · 1g NC",
        "prepTime": "4 mins (0 cook)"
      },
      {
        "mealName": "Savory Coconut-Herb Dinner",
        "dish": "Braised Chicken Thighs in Coconut Milk, Ginger & Sautéed Bok Choy",
        "macros": "42g P · 32g F · 3.5g NC",
        "prepTime": "22 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "Eliminating the Casein Inflammation Spike",
        "body": [
          "For many individuals, dairy is a profound inflammatory trigger. Bovine A1 beta-casein and whey proteins can irritate gut mucosa, drive cystic acne, and trigger sinus congestion.",
          "When people go keto and dramatically increase their cheese intake, they often experience digestive bloat that masks their fat loss.",
          "Ketoplate builds dairy-free plans that keep every day under 20g net carbs."
        ],
        "pullquote": "You do not need cheese to eat keto. Tallow, duck fat, and extra virgin olive oil are superior culinary lipids."
      }
    ],
    "faq": [
      {
        "question": "Is ghee allowed in the dairy-free profile?",
        "answer": "Ketoplate treats ghee as dairy, since it's made from butter, so leaving out dairy leaves out ghee too."
      }
    ],
    "cta": {
      "eyebrow": "DAIRY-FREE KETO",
      "title": "Plan dairy-free keto meals effortlessly on iPhone.",
      "description": "Ketoplate plans keto meals without cream, butter or cheese when you leave out dairy, on your iPhone.",
      "buttonText": "Plan dairy-free on iPhone"
    }
  },
  {
    "slug": "desk-workers-brain-fog",
    "title": "Ketoplate for Desk Workers: Keto Lunches That Are Already Decided",
    "targetAudience": "Software developers, writers, remote workers, and analysts sitting at screens all day",
    "subtitle": "Lunch planned with the rest of the week, with make-ahead options you can pack the night before.",
    "category": "Cognitive Performance",
    "readingTime": "3 min read",
    "heroMetrics": [
      {
        "label": "Lunches decided",
        "value": "All week"
      },
      {
        "label": "Leftovers",
        "value": "Planned in"
      },
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      }
    ],
    "painPoints": [
      {
        "title": "The Post-Lunch Productivity Death Spiral",
        "description": "Eating a sandwich or burrito bowl at 1:00 PM triggers massive insulin release, followed by reactive hypoglycemia and irresistible sleepiness right during peak work hours."
      },
      {
        "title": "Constant Grazing While Staring at Screens",
        "description": "Boredom and sedentary desk work lead to mindless afternoon snacking on pretzels, chips, and sodas that destroy metabolic focus."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "Zero-Somnolence Lunch Architecture",
        "description": "Ketoplate plans lunches that fit your carb cap and protein target, so the afternoon doesn't start with a carb-heavy meal."
      },
      {
        "title": "Sustained Satiety",
        "description": "High amino acid density and stable ketone production turn off ghrelin signals, completely eliminating the impulse to visit the office kitchen at 3:30 PM."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Morning Sharpness",
        "dish": "Black Coffee or Tea with 3 Soft-Boiled Pasture Eggs & Flake Salt",
        "macros": "21g P · 15g F · 0.8g NC",
        "prepTime": "4 mins"
      },
      {
        "mealName": "Zero-Crash Desk Lunch",
        "dish": "Grilled Chicken Strips over Arugula, Sliced Avocado & Olive Oil",
        "macros": "44g P · 22g F · 2g NC",
        "prepTime": "3 mins (carryover)"
      },
      {
        "mealName": "Evening Restorative Dinner",
        "dish": "Seared Grass-Fed Sirloin Steak with Garlic Sautéed Spinach",
        "macros": "48g P · 26g F · 2.5g NC",
        "prepTime": "15 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "The Neurochemistry of Afternoon Energy",
        "body": [
          "The dreaded '2 PM food coma' is not a personal character flaw; it is the direct neurochemical consequence of carbohydrate-induced reactive hypoglycemia and tryptophan shunting.",
          "When you remove high-glycemic starches from your midday meal, your blood glucose curve remains completely horizontal. The brain runs on clean beta-hydroxybutyrate and basal glucose, providing sustained focus without caffeine spikes.",
          "Ketoplate decides your lunches for the week, so midday food takes no thought."
        ],
        "pullquote": "Eliminate the sandwich crash. Flat blood sugar means five continuous hours of afternoon deep work."
      }
    ],
    "faq": [
      {
        "question": "Can I prepare all my workday lunches in advance?",
        "answer": "Often, yes. Ketoplate plans leftovers in, so some lunches are a second portion of an earlier dinner, ready to pack."
      }
    ],
    "cta": {
      "eyebrow": "COGNITIVE STAMINA",
      "title": "Eliminate afternoon brain fog on iPhone.",
      "description": "Ketoplate plans keto lunches that fit your carb cap and protein target, on your iPhone.",
      "buttonText": "Plan cognitive keto on iPhone"
    }
  },
  {
    "slug": "vegetarian-keto",
    "title": "Ketoplate for Vegetarian Keto: Under 20g Net Carbs for Vegetarians",
    "targetAudience": "Vegetarians who want the cognitive and metabolic benefits of ketosis without meat",
    "subtitle": "Plant protein usually comes with carbs. Ketoplate builds vegetarian keto weeks from eggs, dairy, tofu, tempeh, halloumi and hemp hearts.",
    "category": "Plant-Based Nutrition",
    "readingTime": "5 min read",
    "heroMetrics": [
      {
        "label": "Net carb cap, by default",
        "value": "20g / day"
      },
      {
        "label": "Diet rules",
        "value": "4, vegetarian included"
      },
      {
        "label": "Recipes",
        "value": "150+ keto"
      }
    ],
    "painPoints": [
      {
        "title": "The Plant Protein Carbohydrate Bottleneck",
        "description": "Most plant proteins (beans, lentils, chickpeas) carry 2 to 3 grams of carbohydrate for every gram of protein, making traditional vegan or vegetarian diets incompatible with strict ketosis."
      },
      {
        "title": "Over-Reliance on Chemical Fake Meats",
        "description": "Many vegetarian keto eaters resort to ultra-processed soy isolates and industrial seed oil burgers packed with inflammatory additives to hit their protein targets."
      }
    ],
    "theKetoplateSolution": [
      {
        "title": "High-Bioavailability Vegetarian Anchors",
        "description": "Ketoplate's vegetarian plans lean on eggs, cheese, Greek yogurt, tofu, nuts and seeds, with every day under 20g net carbs."
      },
      {
        "title": "Zero-Fake-Meat Integrity",
        "description": "Excludes processed plant-based meat analogs, using unrefined whole foods to build complete amino acid profiles with natural micronutrient density."
      }
    ],
    "sampleMealPlan": [
      {
        "mealName": "Vegetarian Morning Anchor",
        "dish": "3 Pasture Eggs Scrambled with Feta Cheese, Spinach & Kalamata Olives",
        "macros": "28g P · 24g F · 2g NC",
        "prepTime": "6 mins"
      },
      {
        "mealName": "Plant-Protein Midday Bowl",
        "dish": "Hemp Heart & Chia Seed Porridge with Unsweetened Almond Milk & Crushed Walnuts",
        "macros": "32g P · 30g F · 3.5g NC",
        "prepTime": "4 mins (0 cook)"
      },
      {
        "mealName": "Savory Vegetarian Dinner",
        "dish": "Pan-Seared Paneer or Halloumi Cheese with Roasted Asparagus & Walnut Pesto",
        "macros": "36g P · 34g F · 4g NC",
        "prepTime": "16 mins"
      }
    ],
    "contentSections": [
      {
        "heading": "Solving the Vegetarian Macro Equation",
        "body": [
          "Vegetarian keto is the most mathematically constrained dietary protocol in existence. Standard vegetarian staples — black beans, brown rice, quinoa — are strictly off-limits due to high starch content.",
          "To hit a 100g protein floor while remaining under 25g of net carbs, the meal plan must utilize high-density low-carb vegetarian anchors.",
          "Pasture-raised eggs provide the biological gold standard of protein quality. When paired with high-protein aged cheeses (parmesan, pecorino), hemp hearts (which contain 10g protein and only 1g net carb per 30g), and avocado, a vegetarian can achieve deep nutritional ketosis without touching a single cut of meat."
        ],
        "pullquote": "Vegetarian keto is mathematically challenging, but completely solvable with eggs, hemp hearts, and aged cheeses."
      },
      {
        "heading": "Bypassing Ultra-Processed Soy Analogs",
        "body": [
          "Many commercial vegetarian 'keto' products are extruded soy protein isolates bound with methylcellulose and fried in canola oil. These industrial products disrupt gut microbiota and drive systemic inflammation.",
          "Ketoplate builds vegetarian plans from real whole foods and shows the protein in every meal against your target."
        ]
      }
    ],
    "faq": [
      {
        "question": "Can I do 100% vegan keto in Ketoplate?",
        "answer": "Ketoplate supports vegetarian keto, with eggs and dairy, but not vegan keto. Without eggs and dairy, too few keto recipes are left to plan a varied week."
      }
    ],
    "cta": {
      "eyebrow": "VEGETARIAN KETO",
      "title": "Master vegetarian low-carb eating on iPhone.",
      "description": "Ketoplate plans vegetarian keto weeks under 20g net carbs, with protein shown against your target, on your iPhone.",
      "buttonText": "Plan vegetarian keto on iPhone"
    }
  }
];

export function getUseCaseBySlug(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}
