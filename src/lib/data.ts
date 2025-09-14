import { PlaceHolderImages } from "./placeholder-images";

export type Module = {
  id: string;
  title: string;
  description: string;
  content: string;
  image: string;
  quiz: Quiz;
};

export type Quiz = {
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
};

export type Drill = {
  id: string;
  title: string;
  type: "earthquake" | "fire" | "flood";
  description: string;
  image: string;
  steps: {
    title: string;
    description: string;
  }[];
};

export type Alert = {
  id: string;
  region: string;
  type: string;
  severity: "Low" | "Moderate" | "High" | "Critical";
  message: string;
  timestamp: string;
};

export type EmergencyContact = {
  id: string;
  name: string;
  type: "Hospital" | "Police" | "Fire Station" | "Ambulance";
  phone: string;
  region: string;
};

export const modules: Module[] = [
  {
    id: "earthquake-preparedness",
    title: "Earthquake Preparedness",
    description: "Learn how to stay safe before, during, and after an earthquake.",
    content: "Earthquakes can strike without warning. It's crucial to know what to do. Before an earthquake, secure heavy furniture and create an emergency kit. During the shaking, 'Drop, Cover, and Hold On'. Get under a sturdy piece of furniture and hold on. After the shaking stops, check for injuries and hazards like gas leaks or fires. Evacuate if necessary and move to an open area away from buildings.",
    image: PlaceHolderImages.find((img) => img.id === "module-earthquake")?.imageUrl || "",
    quiz: {
      questions: [
        {
          question: "What is the first thing you should do during an earthquake?",
          options: ["Run outside", "Scream for help", "Drop, Cover, and Hold On", "Call the police"],
          answer: "Drop, Cover, and Hold On",
        },
        {
          question: "Where is the safest place to be during an earthquake?",
          options: ["In a doorway", "Under a sturdy table", "Near a window", "In an elevator"],
          answer: "Under a sturdy table",
        },
        {
            question: "What should be in your emergency kit?",
            options: ["Video games", "Water, food, and a first-aid kit", "Expensive jewelry", "Just a flashlight"],
            answer: "Water, food, and a first-aid kit",
        },
      ],
    },
  },
  {
    id: "fire-safety",
    title: "Fire Safety Essentials",
    description: "Understand the basics of fire prevention and what to do in case of a fire.",
    content: "Fire safety is vital for every household and building. Install smoke alarms and test them monthly. Have a fire extinguisher and know how to use it (PASS: Pull, Aim, Squeeze, Sweep). Create and practice a fire escape plan with your family. If a fire occurs, get out and stay out. Close doors behind you to slow the spread of fire. Call the emergency services from a safe location.",
    image: PlaceHolderImages.find((img) => img.id === "module-fire")?.imageUrl || "",
    quiz: {
      questions: [
        {
          question: "What does the 'A' in the PASS acronym for using a fire extinguisher stand for?",
          options: ["Activate", "Alert", "Aim", "Action"],
          answer: "Aim",
        },
        {
          question: "How often should you test your smoke alarms?",
          options: ["Daily", "Weekly", "Monthly", "Yearly"],
          answer: "Monthly",
        },
        {
            question: "If your clothes catch fire, what should you do?",
            options: ["Run to find water", "Stop, Drop, and Roll", "Scream and wave your arms", "Try to blow it out"],
            answer: "Stop, Drop, and Roll",
        },
      ],
    },
  },
  {
    id: "flood-awareness",
    title: "Flood Awareness & Safety",
    description: "Know the risks of floods and how to prepare and respond.",
    content: "Floods are one of the most common natural disasters. Be aware of flood risks in your area. Prepare by having an emergency kit and a family communication plan. If a flood is likely, move to higher ground. Never walk, swim, or drive through floodwaters. 'Turn Around, Don't Drown!' After a flood, avoid contaminated water and listen to authorities for information and instructions.",
    image: PlaceHolderImages.find((img) => img.id === "module-flood")?.imageUrl || "",
    quiz: {
      questions: [
        {
          question: "What is the most important rule when encountering floodwaters?",
          options: ["Test the depth with a stick", "Drive through it quickly", "Turn Around, Don't Drown!", "Wade through if it's below your knees"],
          answer: "Turn Around, Don't Drown!",
        },
        {
          question: "What should you do to prepare for a flood?",
          options: ["Buy a boat", "Move to a different city", "Prepare an emergency kit and move to higher ground", "Ignore the warnings"],
          answer: "Prepare an emergency kit and move to higher ground",
        },
      ],
    },
  },
  {
    id: "basic-first-aid",
    title: "Basic First Aid",
    description: "Learn essential first aid skills to help in an emergency.",
    content: "Basic first aid can save lives. The three Cs of first aid are Check, Call, and Care. Check the scene for safety and the person for responsiveness. Call for medical help. Care for the person by providing immediate assistance for bleeding, burns, or other injuries until professional help arrives. Knowing how to perform CPR and use an AED can be critical.",
    image: PlaceHolderImages.find((img) => img.id === "module-first-aid")?.imageUrl || "",
    quiz: {
      questions: [
        {
          question: "What are the three C's of first aid?",
          options: ["Check, Call, Care", "Calm, Cool, Collected", "Cover, Compress, Clean", "Call, Carry, Comfort"],
          answer: "Check, Call, Care",
        },
        {
            question: "For a minor burn, what is the first thing you should do?",
            options: ["Apply butter", "Pop any blisters", "Run cool water over it", "Wrap it tightly"],
            answer: "Run cool water over it",
        },
      ],
    },
  },
];

export const drills: Drill[] = [
  {
    id: "earthquake-drill",
    type: "earthquake",
    title: "Earthquake Drill",
    description: "Practice the 'Drop, Cover, and Hold On' technique.",
    image: PlaceHolderImages.find((img) => img.id === "drill-earthquake")?.imageUrl || "",
    steps: [
      {
        title: "Step 1: Drop",
        description: "As soon as you feel shaking, DROP to your hands and knees. This position prevents you from being knocked down and allows you to move if necessary.",
      },
      {
        title: "Step 2: Cover",
        description: "COVER your head and neck with one arm and hand. If a sturdy table or desk is nearby, crawl underneath it for shelter. If no shelter is nearby, crawl next to an interior wall (away from windows).",
      },
      {
        title: "Step 3: Hold On",
        description: "HOLD ON to your shelter (or your head and neck) until the shaking stops. Be prepared to move with your shelter if it shifts.",
      },
      {
        title: "Step 4: Aftermath",
        description: "Once the shaking stops, wait for a moment, then carefully check your surroundings for hazards before moving. Evacuate if the building is damaged.",
      },
    ],
  },
  {
    id: "fire-drill",
    type: "fire",
    title: "Fire Evacuation Drill",
    description: "Practice your building's fire escape plan.",
    image: PlaceHolderImages.find((img) => img.id === "drill-fire")?.imageUrl || "",
    steps: [
        {
            title: "Step 1: Alarm",
            description: "A fire alarm sounds. Immediately stop what you are doing.",
        },
        {
            title: "Step 2: Check for Smoke",
            description: "Before opening any door, feel it with the back of your hand. If it's hot, do not open it. Use your alternate escape route. If it's cool, open it slowly.",
        },
        {
            title: "Step 3: Evacuate",
            description: "Crawl low under smoke. Follow your planned escape route to the nearest exit. Close doors behind you. Do not use elevators.",
        },
        {
            title: "Step 4: Meet Up",
            description: "Go to your designated meeting point outside. Stay there until you are accounted for and authorities say it is safe to return.",
        },
    ]
  },
  {
    id: "flood-drill",
    type: "flood",
    title: "Flood Evacuation Drill",
    description: "Simulate moving to a safe, higher location.",
    image: PlaceHolderImages.find((img) => img.id === "drill-flood")?.imageUrl || "",
    steps: [
        {
            title: "Step 1: Alert",
            description: "You receive a flood warning for your area. It's time to activate your emergency plan.",
        },
        {
            title: "Step 2: Gather Supplies",
            description: "Quickly grab your pre-packed emergency kit (go-bag). This should include water, food, medication, a flashlight, and important documents.",
        },
        {
            title: "Step 3: Secure Your Home",
            description: "If you have time, move essential items to an upper floor. Turn off utilities at the main switches or valves if instructed to do so.",
        },
        {
            title: "Step 4: Evacuate to Higher Ground",
            description: "Leave immediately and follow recommended evacuation routes. Do not attempt to walk or drive through floodwaters. Go to a pre-determined safe location on higher ground.",
        }
    ]
  },
];

export const alerts: Alert[] = [
    {
      id: "alert-1",
      region: "Mumbai",
      type: "Cyclone",
      severity: "High",
      message: "Cyclone 'Nisarga' expected to make landfall. High winds and heavy rain predicted. Evacuate coastal areas.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "alert-2",
      region: "Delhi",
      type: "Heatwave",
      severity: "Moderate",
      message: "Severe heatwave conditions. Temperatures expected to exceed 45°C. Stay hydrated and avoid sun exposure.",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "alert-3",
      region: "Chennai",
      type: "Flood",
      severity: "High",
      message: "Heavy rainfall has led to flooding in low-lying areas. Follow instructions from local authorities.",
      timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    },
     {
      id: "alert-4",
      region: "Kolkata",
      type: "Thunderstorm",
      severity: "Low",
      message: "Thunderstorms with lightning likely in the evening. Take necessary precautions.",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
];

export const emergencyContacts: EmergencyContact[] = [
  { id: "c1", name: "City Hospital", type: "Hospital", phone: "102", region: "Delhi" },
  { id: "c2", name: "Police Control Room", type: "Police", phone: "100", region: "Delhi" },
  { id: "c3", name: "Fire Brigade HQ", type: "Fire Station", phone: "101", region: "Delhi" },
  { id: "c4", name: "General Hospital", type: "Hospital", phone: "108", region: "Mumbai" },
  { id: "c5", name: "Mumbai Police", type: "Police", phone: "100", region: "Mumbai" },
  { id: "c6", name: "Mumbai Fire Brigade", type: "Fire Station", phone: "101", region: "Mumbai" },
  { id: "c7", name: "Apollo Hospital", type: "Hospital", phone: "1066", region: "Chennai" },
  { id: "c8", name: "Chennai City Police", type: "Police", phone: "100", region: "Chennai" },
  { id: "c9", name: "TN Fire & Rescue", type: "Fire Station", phone: "101", region: "Chennai" },
  { id: "c10", name: "AMRI Hospital", type: "Hospital", phone: "104", region: "Kolkata" },
  { id: "c11", name: "Kolkata Police", type: "Police", phone: "100", region: "Kolkata" },
  { id: "c12", name: "WB Fire Service", type: "Fire Station", phone: "101", region: "Kolkata" },
];
