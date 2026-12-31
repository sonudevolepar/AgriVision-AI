const treatmentDatabase = [
  {
    keywords: ["apple_scab"],
    title: "Apple Scab",
    symptoms: "Leaves par olive-green ya brown spots aur fruits par dark marks dikh sakte hain.",
    treatment: [
      "Infected leaves aur fallen fruits remove karein.",
      "Trees ki proper pruning karein.",
      "Zarurat par agriculture expert ki advice se approved fungicide use karein."
    ],
    prevention: [
      "Orchard clean rakhein.",
      "Leaves ko long time tak wet rehne se bachayein.",
      "Disease-resistant varieties select karein."
    ]
  },
  {
    keywords: ["black_rot"],
    title: "Black Rot",
    symptoms: "Leaves par brown spots, fruits mein rotting aur branches par wounds dikh sakte hain.",
    treatment: [
      "Infected fruits aur branches remove karein.",
      "Plant waste ko orchard mein collect na hone dein.",
      "Severe infection mein agriculture expert se consult karein."
    ],
    prevention: [
      "Trees ki regular pruning karein.",
      "Healthy planting material use karein.",
      "Orchard regularly monitor karein."
    ]
  },
  {
    keywords: ["cedar_apple_rust"],
    title: "Cedar Apple Rust",
    symptoms: "Leaves par yellow-orange spots dikhai dete hain.",
    treatment: [
      "Highly infected leaves remove karein.",
      "Disease confirm karne ke liye expert se contact karein.",
      "Zarurat par locally approved fungicide use karein."
    ],
    prevention: [
      "Orchard ki regular checking karein.",
      "Disease-resistant varieties select karein.",
      "Alternative host plants ka management expert ki advice se karein."
    ]
  },
  {
    keywords: ["powdery_mildew"],
    title: "Powdery Mildew",
    symptoms: "Leaves par white powder jaisi layer aur leaf curling dikh sakti hai.",
    treatment: [
      "Highly infected leaves remove karein.",
      "Plants ke beech proper distance maintain karein.",
      "Expert ki advice se approved fungicide select karein."
    ],
    prevention: [
      "Proper air circulation maintain karein.",
      "Plants regularly monitor karein.",
      "Overcrowded plantation se bachein."
    ]
  },
  {
    keywords: ["cercospora_leaf_spot", "gray_leaf_spot"],
    title: "Cercospora / Gray Leaf Spot",
    symptoms: "Leaves par brown ya grey colour ke spots dikhte hain.",
    treatment: [
      "Infected leaves aur crop residues ka management karein.",
      "Field mein waterlogging se bachein.",
      "Severe infection mein agriculture expert se consult karein."
    ],
    prevention: [
      "Crop rotation follow karein.",
      "Healthy seeds aur planting material use karein.",
      "Proper plant spacing maintain karein."
    ]
  },
  {
    keywords: ["common_rust"],
    title: "Corn Common Rust",
    symptoms: "Corn leaves par small raised reddish-brown spots dikhte hain.",
    treatment: [
      "Infection ki severity check karein.",
      "Disease-resistant varieties ke liye expert se advice lein.",
      "Zarurat par approved fungicide ke liye expert se consult karein."
    ],
    prevention: [
      "Disease-resistant varieties plant karein.",
      "Field regularly monitor karein.",
      "Crop residues ka proper management karein."
    ]
  },
  {
    keywords: ["northern_leaf_blight"],
    title: "Northern Leaf Blight",
    symptoms: "Corn leaves par long brown ya grey spots dikhte hain.",
    treatment: [
      "Infected crop ki condition check karein.",
      "Crop residues ka proper management karein.",
      "Severe infection mein expert se consult karein."
    ],
    prevention: [
      "Crop rotation follow karein.",
      "Disease-resistant varieties select karein.",
      "Proper plant spacing maintain karein."
    ]
  },
  {
    keywords: ["black_measles", "esca"],
    title: "Grape Esca",
    symptoms: "Grape leaves par yellow ya brown spots aur branches weak ho sakti hain.",
    treatment: [
      "Infected aur dry branches ki pruning karein.",
      "Pruning tools clean rakhein.",
      "Affected vines ke management ke liye expert se advice lein."
    ],
    prevention: [
      "Healthy planting material use karein.",
      "Pruning wounds minimum rakhein.",
      "Orchard regularly inspect karein."
    ]
  },
  {
    keywords: ["leaf_blight", "isariopsis"],
    title: "Leaf Blight",
    symptoms: "Leaves par brown spots aur drying ke symptoms dikhte hain.",
    treatment: [
      "Infected leaves remove karein.",
      "Leaves ko unnecessarily wet hone se bachayein.",
      "Disease confirm hone ke baad expert se advice lein."
    ],
    prevention: [
      "Field clean rakhein.",
      "Proper plant spacing maintain karein.",
      "Healthy planting material use karein."
    ]
  },
  {
    keywords: ["huanglongbing", "citrus_greening"],
    title: "Citrus Greening",
    symptoms: "Leaves yellow ho sakti hain aur fruits small ya deformed ho sakte hain.",
    treatment: [
      "Affected plant ka expert se inspection karwayein.",
      "Disease spread karne wale insects ka proper management karein.",
      "Severely affected plants ke management ke liye expert se advice lein."
    ],
    prevention: [
      "Certified healthy planting material use karein.",
      "Insects regularly monitor karein.",
      "Infected plants ko ignore na karein."
    ]
  },
  {
    keywords: ["bacterial_spot"],
    title: "Bacterial Spot",
    symptoms: "Leaves par small dark-brown spots aur kabhi-kabhi yellow border dikhai deta hai.",
    treatment: [
      "Infected leaves carefully remove karein.",
      "Wet plants ko touch karne se bachein.",
      "Proper management ke liye agriculture expert se consult karein."
    ],
    prevention: [
      "Healthy seeds aur plants use karein.",
      "Crop residues remove karein.",
      "Water splashes se infection spread hone se bachayein."
    ]
  },
  {
    keywords: ["early_blight"],
    title: "Early Blight",
    symptoms: "Old leaves par round brown spots aur concentric ring jaise marks dikhte hain.",
    treatment: [
      "Infected leaves remove karein.",
      "Plants ke around weeds aur residues clean rakhein.",
      "Zarurat par expert ki advice se approved fungicide use karein."
    ],
    prevention: [
      "Crop rotation follow karein.",
      "Leaves ko wet karne wali irrigation kam karein.",
      "Proper plant spacing maintain karein."
    ]
  },
  {
    keywords: ["late_blight"],
    title: "Late Blight",
    symptoms: "Leaves par water-soaked dark spots aur white fungal growth dikh sakti hai.",
    treatment: [
      "Infected plants ka immediately inspection karwayein.",
      "Highly infected plants aur residues ka safe management karein.",
      "Disease rapidly spread ho sakti hai, isliye agriculture expert se immediately consult karein."
    ],
    prevention: [
      "Healthy seeds aur planting material use karein.",
      "Field mein waterlogging se bachein.",
      "Plants regularly monitor karein."
    ]
  },
  {
    keywords: ["leaf_mold"],
    title: "Tomato Leaf Mold",
    symptoms: "Leaves ke upper side yellow spots aur lower side olive-coloured fungal growth dikh sakti hai.",
    treatment: [
      "Infected leaves remove karein.",
      "Greenhouse mein humidity kam rakhein.",
      "Proper air circulation maintain karein."
    ],
    prevention: [
      "Excessive humidity se bachein.",
      "Proper plant spacing maintain karein.",
      "Morning time mein irrigation karein."
    ]
  },
  {
    keywords: ["septoria_leaf_spot"],
    title: "Septoria Leaf Spot",
    symptoms: "Leaves par small round spots dikhte hain, jinke centre ka colour lighter ho sakta hai.",
    treatment: [
      "Infected lower leaves remove karein.",
      "Plant residues clean rakhein.",
      "Zarurat par expert se treatment advice lein."
    ],
    prevention: [
      "Crop rotation follow karein.",
      "Leaves ko wet hone se bachayein.",
      "Proper air circulation maintain karein."
    ]
  },
  {
    keywords: ["spider_mites", "two_spotted"],
    title: "Spider Mites",
    symptoms: "Leaves par small yellow dots, fine webbing aur leaves dry hone ke symptoms dikhte hain.",
    treatment: [
      "Leaves ke lower side par mites check karein.",
      "Mild infection mein leaves ke lower side ko water se gently clean karein.",
      "Severe infection mein expert ki advice se suitable control method use karein."
    ],
    prevention: [
      "Plants regularly inspect karein.",
      "Beneficial insects ko protect karein.",
      "Plants ko water stress se bachayein."
    ]
  },
  {
    keywords: ["target_spot"],
    title: "Target Spot",
    symptoms: "Leaves par round brown spots aur ring-like marks dikh sakte hain.",
    treatment: [
      "Infected leaves remove karein.",
      "Plants ke beech air circulation improve karein.",
      "Severe infection mein agriculture expert se consult karein."
    ],
    prevention: [
      "Crop rotation follow karein.",
      "Field residues ka proper management karein.",
      "Leaves par long time tak moisture na rehne dein."
    ]
  },
  {
    keywords: ["yellow_leaf_curl"],
    title: "Tomato Yellow Leaf Curl Virus",
    symptoms: "Leaves upward curl hoti hain, yellow ho sakti hain aur plant growth slow ho jati hai.",
    treatment: [
      "Infected plant ka expert se inspection karwayein.",
      "Whitefly jaise vector insects ka proper management karein.",
      "Is virus ka koi general curative treatment available nahi hai."
    ],
    prevention: [
      "Healthy planting material use karein.",
      "Vector insects regularly monitor karein.",
      "Field mein weeds ka management karein."
    ]
  },
  {
    keywords: ["mosaic_virus"],
    title: "Tomato Mosaic Virus",
    symptoms: "Leaves par light aur dark green mosaic pattern aur distorted growth dikh sakti hai.",
    treatment: [
      "Infected plant isolate karein aur expert se disease confirm karwayein.",
      "Plant sap se doosre plants mein infection spread hone se bachayein.",
      "Tools properly clean karein."
    ],
    prevention: [
      "Healthy seeds use karein.",
      "Hands aur tools clean rakhein.",
      "Infected plants ko healthy plants se separate rakhein."
    ]
  },
  {
    keywords: ["healthy"],
    title: "Healthy Plant",
    symptoms: "Model ko kisi major disease ka clear indication nahi mila.",
    treatment: [
      "Abhi disease-specific treatment ki zarurat nahi dikh rahi hai.",
      "Plant ko regularly monitor karte rahein."
    ],
    prevention: [
      "Balanced irrigation aur nutrition provide karein.",
      "Field clean rakhein.",
      "Leaves aur stem regularly check karein."
    ]
  }
];

export function getTreatmentInfo(diseaseClass) {
  if (!diseaseClass) return null;

  const normalized = diseaseClass.toLowerCase();

  const match = treatmentDatabase.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword))
  );

  if (match) return match;

  return {
    title: diseaseClass.replaceAll("___", " - ").replaceAll("_", " "),
    symptoms: "Is disease ke symptoms confirm karne ke liye plant ka proper inspection zaroori hai.",
    treatment: [
      "Affected plant ko carefully inspect karein.",
      "Infected leaves aur plant residues ka proper management karein.",
      "Correct treatment ke liye local agriculture expert se consult karein."
    ],
    prevention: [
      "Healthy seeds aur planting material use karein.",
      "Field regularly monitor karein.",
      "Balanced irrigation aur cleanliness maintain karein."
    ]
  };
}
