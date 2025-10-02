import { Question } from "@shared/schema";

export const questionBank: Omit<Question, "id">[] = [
  // Physics - Thermodynamics
  {
    topic: "Thermodynamics",
    subject: "Physics",
    question: "What is the first law of thermodynamics?",
    options: [
      "Energy can be created but not destroyed",
      "Energy can neither be created nor destroyed",
      "Energy can be destroyed but not created",
      "Energy is always constant"
    ],
    correctAnswer: "Energy can neither be created nor destroyed",
    difficulty: "easy"
  },
  {
    topic: "Thermodynamics",
    subject: "Physics",
    question: "In an isothermal process, which quantity remains constant?",
    options: ["Pressure", "Volume", "Temperature", "Heat"],
    correctAnswer: "Temperature",
    difficulty: "easy"
  },
  {
    topic: "Thermodynamics",
    subject: "Physics",
    question: "What is entropy?",
    options: [
      "Measure of disorder in a system",
      "Total energy of a system",
      "Temperature of a system",
      "Pressure of a system"
    ],
    correctAnswer: "Measure of disorder in a system",
    difficulty: "medium"
  },
  {
    topic: "Thermodynamics",
    subject: "Physics",
    question: "In an adiabatic process, what remains constant?",
    options: ["Heat transfer", "Temperature", "Pressure", "No heat transfer occurs"],
    correctAnswer: "No heat transfer occurs",
    difficulty: "medium"
  },
  {
    topic: "Thermodynamics",
    subject: "Physics",
    question: "The efficiency of a Carnot engine depends on:",
    options: [
      "The temperatures of the source and sink",
      "The working substance",
      "The amount of heat absorbed",
      "The speed of operation"
    ],
    correctAnswer: "The temperatures of the source and sink",
    difficulty: "hard"
  },

  // Physics - Kinematics
  {
    topic: "Kinematics",
    subject: "Physics",
    question: "What is the SI unit of acceleration?",
    options: ["m/s", "m/s²", "m²/s", "s/m"],
    correctAnswer: "m/s²",
    difficulty: "easy"
  },
  {
    topic: "Kinematics",
    subject: "Physics",
    question: "A body starting from rest moves with uniform acceleration. The distance covered in the 5th second is:",
    options: ["5a", "9a/2", "25a/2", "9a"],
    correctAnswer: "9a/2",
    difficulty: "medium"
  },
  {
    topic: "Kinematics",
    subject: "Physics",
    question: "For a projectile, the angle between velocity and acceleration at the highest point is:",
    options: ["0°", "45°", "90°", "180°"],
    correctAnswer: "90°",
    difficulty: "medium"
  },
  {
    topic: "Kinematics",
    subject: "Physics",
    question: "The area under velocity-time graph represents:",
    options: ["Acceleration", "Displacement", "Speed", "Force"],
    correctAnswer: "Displacement",
    difficulty: "easy"
  },
  {
    topic: "Kinematics",
    subject: "Physics",
    question: "Two bodies of different masses are dropped from heights h and 2h. The ratio of time taken to reach the ground is:",
    options: ["1:1", "1:2", "1:√2", "2:1"],
    correctAnswer: "1:√2",
    difficulty: "hard"
  },

  // Physics - Mechanics
  {
    topic: "Mechanics",
    subject: "Physics",
    question: "Newton's first law of motion is also known as:",
    options: ["Law of inertia", "Law of momentum", "Law of force", "Law of acceleration"],
    correctAnswer: "Law of inertia",
    difficulty: "easy"
  },
  {
    topic: "Mechanics",
    subject: "Physics",
    question: "The unit of momentum is:",
    options: ["kg m/s", "kg m/s²", "N s²", "kg/s"],
    correctAnswer: "kg m/s",
    difficulty: "easy"
  },
  {
    topic: "Mechanics",
    subject: "Physics",
    question: "Work done by a force is maximum when the angle between force and displacement is:",
    options: ["0°", "45°", "90°", "180°"],
    correctAnswer: "0°",
    difficulty: "medium"
  },
  {
    topic: "Mechanics",
    subject: "Physics",
    question: "The coefficient of restitution for a perfectly elastic collision is:",
    options: ["0", "0.5", "1", "∞"],
    correctAnswer: "1",
    difficulty: "medium"
  },
  {
    topic: "Mechanics",
    subject: "Physics",
    question: "A ball is thrown upward with velocity v. The maximum height reached is proportional to:",
    options: ["v", "v²", "√v", "1/v"],
    correctAnswer: "v²",
    difficulty: "hard"
  },

  // Chemistry - Organic Chemistry
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    question: "What is the general formula for alkanes?",
    options: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
    correctAnswer: "CnH2n+2",
    difficulty: "easy"
  },
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    question: "Which of the following is an aromatic compound?",
    options: ["Cyclohexane", "Benzene", "Hexane", "Propene"],
    correctAnswer: "Benzene",
    difficulty: "easy"
  },
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    question: "The hybridization of carbon in ethene (C2H4) is:",
    options: ["sp", "sp²", "sp³", "sp³d"],
    correctAnswer: "sp²",
    difficulty: "medium"
  },
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    question: "Which reagent is used for Markovnikov addition to alkenes?",
    options: ["HBr in presence of peroxide", "HBr", "H2SO4", "KMnO4"],
    correctAnswer: "HBr",
    difficulty: "medium"
  },
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    question: "Friedel-Crafts alkylation of benzene requires:",
    options: ["AlCl3", "FeCl3", "ZnCl2", "CuCl2"],
    correctAnswer: "AlCl3",
    difficulty: "hard"
  },

  // Chemistry - Inorganic Chemistry
  {
    topic: "Inorganic Chemistry",
    subject: "Chemistry",
    question: "What is the oxidation state of Cr in K2Cr2O7?",
    options: ["+3", "+6", "+7", "+2"],
    correctAnswer: "+6",
    difficulty: "medium"
  },
  {
    topic: "Inorganic Chemistry",
    subject: "Chemistry",
    question: "Which of the following is amphoteric?",
    options: ["NaOH", "Al2O3", "HCl", "MgO"],
    correctAnswer: "Al2O3",
    difficulty: "medium"
  },
  {
    topic: "Inorganic Chemistry",
    subject: "Chemistry",
    question: "The color of potassium permanganate is due to:",
    options: ["d-d transition", "Charge transfer", "f-f transition", "Ligand to metal charge transfer"],
    correctAnswer: "Charge transfer",
    difficulty: "hard"
  },
  {
    topic: "Inorganic Chemistry",
    subject: "Chemistry",
    question: "Which halogen is most reactive?",
    options: ["F", "Cl", "Br", "I"],
    correctAnswer: "F",
    difficulty: "easy"
  },
  {
    topic: "Inorganic Chemistry",
    subject: "Chemistry",
    question: "The shape of SF6 molecule is:",
    options: ["Tetrahedral", "Octahedral", "Square planar", "Trigonal bipyramidal"],
    correctAnswer: "Octahedral",
    difficulty: "medium"
  },

  // Chemistry - Physical Chemistry
  {
    topic: "Physical Chemistry",
    subject: "Chemistry",
    question: "What is the pH of a neutral solution at 25°C?",
    options: ["0", "7", "14", "1"],
    correctAnswer: "7",
    difficulty: "easy"
  },
  {
    topic: "Physical Chemistry",
    subject: "Chemistry",
    question: "The rate of a chemical reaction doubles for every 10°C rise in temperature. This is explained by:",
    options: ["Arrhenius equation", "Le Chatelier's principle", "Hess's law", "Raoult's law"],
    correctAnswer: "Arrhenius equation",
    difficulty: "medium"
  },
  {
    topic: "Physical Chemistry",
    subject: "Chemistry",
    question: "For an endothermic reaction, the enthalpy change (ΔH) is:",
    options: ["Positive", "Negative", "Zero", "Depends on temperature"],
    correctAnswer: "Positive",
    difficulty: "easy"
  },
  {
    topic: "Physical Chemistry",
    subject: "Chemistry",
    question: "The unit of rate constant for a first-order reaction is:",
    options: ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "mol² L⁻² s⁻¹"],
    correctAnswer: "s⁻¹",
    difficulty: "medium"
  },
  {
    topic: "Physical Chemistry",
    subject: "Chemistry",
    question: "Gibbs free energy change is negative for:",
    options: ["Non-spontaneous process", "Spontaneous process", "Equilibrium process", "Reversible process"],
    correctAnswer: "Spontaneous process",
    difficulty: "hard"
  },

  // Mathematics - Calculus
  {
    topic: "Calculus",
    subject: "Mathematics",
    question: "The derivative of sin(x) is:",
    options: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"],
    correctAnswer: "cos(x)",
    difficulty: "easy"
  },
  {
    topic: "Calculus",
    subject: "Mathematics",
    question: "∫x² dx is equal to:",
    options: ["x³/3 + C", "2x + C", "x³ + C", "x²/2 + C"],
    correctAnswer: "x³/3 + C",
    difficulty: "easy"
  },
  {
    topic: "Calculus",
    subject: "Mathematics",
    question: "The value of lim(x→0) (sin x)/x is:",
    options: ["0", "1", "∞", "Undefined"],
    correctAnswer: "1",
    difficulty: "medium"
  },
  {
    topic: "Calculus",
    subject: "Mathematics",
    question: "If y = e^x, then dy/dx is:",
    options: ["e^x", "xe^(x-1)", "e", "x"],
    correctAnswer: "e^x",
    difficulty: "easy"
  },
  {
    topic: "Calculus",
    subject: "Mathematics",
    question: "The second derivative test is used to find:",
    options: ["Maxima and minima", "Inflection points", "Both A and B", "None"],
    correctAnswer: "Both A and B",
    difficulty: "medium"
  },

  // Mathematics - Algebra
  {
    topic: "Algebra",
    subject: "Mathematics",
    question: "The roots of the equation x² - 5x + 6 = 0 are:",
    options: ["2, 3", "1, 6", "-2, -3", "5, 1"],
    correctAnswer: "2, 3",
    difficulty: "easy"
  },
  {
    topic: "Algebra",
    subject: "Mathematics",
    question: "If the discriminant of a quadratic equation is negative, the roots are:",
    options: ["Real and equal", "Real and unequal", "Complex", "Rational"],
    correctAnswer: "Complex",
    difficulty: "medium"
  },
  {
    topic: "Algebra",
    subject: "Mathematics",
    question: "The sum of first n natural numbers is:",
    options: ["n(n+1)/2", "n(n-1)/2", "n²", "2n"],
    correctAnswer: "n(n+1)/2",
    difficulty: "easy"
  },
  {
    topic: "Algebra",
    subject: "Mathematics",
    question: "The value of log₁₀(1000) is:",
    options: ["2", "3", "4", "10"],
    correctAnswer: "3",
    difficulty: "easy"
  },
  {
    topic: "Algebra",
    subject: "Mathematics",
    question: "In an arithmetic progression, if a = 2 and d = 3, the 10th term is:",
    options: ["29", "32", "27", "30"],
    correctAnswer: "29",
    difficulty: "medium"
  },

  // Biology - Cell Biology
  {
    topic: "Cell Biology",
    subject: "Biology",
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correctAnswer: "Mitochondria",
    difficulty: "easy"
  },
  {
    topic: "Cell Biology",
    subject: "Biology",
    question: "DNA replication occurs in which phase of the cell cycle?",
    options: ["G1 phase", "S phase", "G2 phase", "M phase"],
    correctAnswer: "S phase",
    difficulty: "medium"
  },
  {
    topic: "Cell Biology",
    subject: "Biology",
    question: "The function of ribosomes is:",
    options: ["Protein synthesis", "Lipid synthesis", "ATP production", "DNA replication"],
    correctAnswer: "Protein synthesis",
    difficulty: "easy"
  },
  {
    topic: "Cell Biology",
    subject: "Biology",
    question: "Which of the following is present only in plant cells?",
    options: ["Cell wall", "Cell membrane", "Nucleus", "Mitochondria"],
    correctAnswer: "Cell wall",
    difficulty: "easy"
  },
  {
    topic: "Cell Biology",
    subject: "Biology",
    question: "The process of programmed cell death is called:",
    options: ["Necrosis", "Apoptosis", "Mitosis", "Meiosis"],
    correctAnswer: "Apoptosis",
    difficulty: "medium"
  },
];

export function getQuestionsByTopic(topic: string, count: number = 15): Omit<Question, "id">[] {
  const normalizedTopic = topic.toLowerCase().trim();
  
  const matchedQuestions = questionBank.filter(q => 
    q.topic.toLowerCase().includes(normalizedTopic) ||
    q.subject.toLowerCase().includes(normalizedTopic) ||
    normalizedTopic.includes(q.topic.toLowerCase()) ||
    normalizedTopic.includes(q.subject.toLowerCase())
  );

  if (matchedQuestions.length === 0) {
    return questionBank.slice(0, count);
  }

  if (matchedQuestions.length <= count) {
    return matchedQuestions;
  }

  const shuffled = [...matchedQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
