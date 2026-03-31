// Forge LMS - Seed Data
// Standards sourced from NJ Student Learning Standards (NJSLS)

export interface Standard {
  id: string;
  code: string;
  subject: "ELA" | "Mathematics" | "Science" | "Social Studies";
  gradeLevel: string;
  domain: string;
  description: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  gradeLevel: string;
  standardIds: string[];
  stages: {
    hook: string;
    teach: string;
    discuss: string;
    explore: string;
    present: string;
  };
}

export interface Student {
  id: string;
  name: string;
  email: string;
  gradeLevel: string;
  completedChallengeIds: string[];
}

// ─── NJ Student Learning Standards (NJSLS) ──────────────────────────────────

export const standards: Standard[] = [
  // ── ELA: Reading Literature ──
  {
    id: "rl-5-1",
    code: "RL.5.1",
    subject: "ELA",
    gradeLevel: "5",
    domain: "Reading: Literature",
    description:
      "Quote accurately from a text, and make relevant connections when explaining what the text says explicitly and when drawing inferences from the text.",
  },
  {
    id: "rl-6-1",
    code: "RL.6.1",
    subject: "ELA",
    gradeLevel: "6",
    domain: "Reading: Literature",
    description:
      "Cite textual evidence and make relevant connections to support analysis of what the text says explicitly as well as inferences drawn from the text.",
  },
  {
    id: "rl-7-1",
    code: "RL.7.1",
    subject: "ELA",
    gradeLevel: "7",
    domain: "Reading: Literature",
    description:
      "Cite several pieces of textual evidence and make relevant connections to support analysis of what the text says explicitly as well as inferences drawn from the text.",
  },
  {
    id: "rl-8-1",
    code: "RL.8.1",
    subject: "ELA",
    gradeLevel: "8",
    domain: "Reading: Literature",
    description:
      "Cite the textual evidence and make relevant connections that most strongly supports an analysis of what the text says explicitly as well as inferences drawn from the text.",
  },

  // ── ELA: Reading Informational Text ──
  {
    id: "ri-5-1",
    code: "RI.5.1",
    subject: "ELA",
    gradeLevel: "5",
    domain: "Reading: Informational Text",
    description:
      "Quote accurately from a text and make relevant connections when explaining what the text says explicitly and when drawing inferences from the text.",
  },
  {
    id: "ri-6-1",
    code: "RI.6.1",
    subject: "ELA",
    gradeLevel: "6",
    domain: "Reading: Informational Text",
    description:
      "Cite textual evidence and make relevant connections to support analysis of what the text says explicitly as well as inferences drawn from the text.",
  },
  {
    id: "ri-7-1",
    code: "RI.7.1",
    subject: "ELA",
    gradeLevel: "7",
    domain: "Reading: Informational Text",
    description:
      "Cite several pieces of textual evidence and make relevant connections to support analysis of what the text says explicitly as well as inferences drawn from the text.",
  },
  {
    id: "ri-8-1",
    code: "RI.8.1",
    subject: "ELA",
    gradeLevel: "8",
    domain: "Reading: Informational Text",
    description:
      "Cite the textual evidence and make relevant connections that most strongly supports an analysis of what the text says explicitly as well as inferences drawn from the text.",
  },

  // ── ELA: Writing ──
  {
    id: "w-5-1",
    code: "W.5.1",
    subject: "ELA",
    gradeLevel: "5",
    domain: "Writing",
    description:
      "Write opinion pieces on topics or texts, supporting a point of view with reasons and information.",
  },
  {
    id: "w-6-1",
    code: "W.6.1",
    subject: "ELA",
    gradeLevel: "6",
    domain: "Writing",
    description:
      "Write arguments to support claims with clear reasons and relevant evidence.",
  },
  {
    id: "w-7-1",
    code: "W.7.1",
    subject: "ELA",
    gradeLevel: "7",
    domain: "Writing",
    description:
      "Write arguments to support claims with clear reasons and relevant evidence, including the discipline-specific content.",
  },
  {
    id: "w-8-1",
    code: "W.8.1",
    subject: "ELA",
    gradeLevel: "8",
    domain: "Writing",
    description:
      "Write arguments to support claims with clear reasons and relevant evidence.",
  },

  // ── ELA: Speaking & Listening ──
  {
    id: "sl-5-1",
    code: "SL.5.1",
    subject: "ELA",
    gradeLevel: "5",
    domain: "Speaking & Listening",
    description:
      "Engage effectively in a range of collaborative discussions (one-on-one, in groups, and teacher-led) with diverse partners on grade 5 topics and texts, building on others' ideas and expressing their own clearly.",
  },
  {
    id: "sl-6-1",
    code: "SL.6.1",
    subject: "ELA",
    gradeLevel: "6",
    domain: "Speaking & Listening",
    description:
      "Engage effectively in a range of collaborative discussions (one-on-one, in groups, and teacher-led) with diverse partners on grade 6 topics, texts, and issues, building on others' ideas and expressing their own clearly.",
  },
  {
    id: "sl-7-1",
    code: "SL.7.1",
    subject: "ELA",
    gradeLevel: "7",
    domain: "Speaking & Listening",
    description:
      "Engage effectively in a range of collaborative discussions (one-on-one, in groups, and teacher-led) with diverse partners on grade 7 topics, texts, and issues, building on others' ideas and expressing their own clearly.",
  },
  {
    id: "sl-8-1",
    code: "SL.8.1",
    subject: "ELA",
    gradeLevel: "8",
    domain: "Speaking & Listening",
    description:
      "Engage effectively in a range of collaborative discussions (one-on-one, in groups, and teacher-led) with diverse partners on grade 8 topics, texts, and issues, building on others' ideas and expressing their own clearly.",
  },

  // ── Mathematics: Number & Operations - Fractions ──
  {
    id: "5-nf-a-1",
    code: "5.NF.A.1",
    subject: "Mathematics",
    gradeLevel: "5",
    domain: "Number & Operations - Fractions",
    description:
      "Add and subtract fractions with unlike denominators (including mixed numbers) by replacing given fractions with equivalent fractions in such a way as to produce an equivalent sum or difference of fractions with like denominators.",
  },
  {
    id: "5-nf-b-3",
    code: "5.NF.B.3",
    subject: "Mathematics",
    gradeLevel: "5",
    domain: "Number & Operations - Fractions",
    description:
      "Interpret a fraction as division of the numerator by the denominator. Solve word problems involving division of whole numbers leading to answers in the form of fractions or mixed numbers.",
  },

  // ── Mathematics: Ratios & Proportional Relationships ──
  {
    id: "6-rp-a-1",
    code: "6.RP.A.1",
    subject: "Mathematics",
    gradeLevel: "6",
    domain: "Ratios & Proportional Relationships",
    description:
      "Understand the concept of a ratio and use ratio language to describe a ratio relationship between two quantities.",
  },
  {
    id: "6-rp-a-3",
    code: "6.RP.A.3",
    subject: "Mathematics",
    gradeLevel: "6",
    domain: "Ratios & Proportional Relationships",
    description:
      "Use ratio and rate reasoning to solve real-world and mathematical problems.",
  },
  {
    id: "7-rp-a-1",
    code: "7.RP.A.1",
    subject: "Mathematics",
    gradeLevel: "7",
    domain: "Ratios & Proportional Relationships",
    description:
      "Compute unit rates associated with ratios of fractions, including ratios of lengths, areas and other quantities measured in like or different units.",
  },
  {
    id: "7-rp-a-2",
    code: "7.RP.A.2",
    subject: "Mathematics",
    gradeLevel: "7",
    domain: "Ratios & Proportional Relationships",
    description:
      "Recognize and represent proportional relationships between quantities.",
  },

  // ── Mathematics: Expressions & Equations ──
  {
    id: "6-ee-a-1",
    code: "6.EE.A.1",
    subject: "Mathematics",
    gradeLevel: "6",
    domain: "Expressions & Equations",
    description:
      "Write and evaluate numerical expressions involving whole-number exponents.",
  },
  {
    id: "6-ee-b-6",
    code: "6.EE.B.6",
    subject: "Mathematics",
    gradeLevel: "6",
    domain: "Expressions & Equations",
    description:
      "Use variables to represent numbers and write expressions when solving a real-world or mathematical problem.",
  },
  {
    id: "7-ee-a-1",
    code: "7.EE.A.1",
    subject: "Mathematics",
    gradeLevel: "7",
    domain: "Expressions & Equations",
    description:
      "Apply properties of operations as strategies to add, subtract, factor, and expand linear expressions with rational coefficients.",
  },
  {
    id: "8-ee-a-1",
    code: "8.EE.A.1",
    subject: "Mathematics",
    gradeLevel: "8",
    domain: "Expressions & Equations",
    description:
      "Know and apply the properties of integer exponents to generate equivalent numerical expressions.",
  },
  {
    id: "8-ee-b-5",
    code: "8.EE.B.5",
    subject: "Mathematics",
    gradeLevel: "8",
    domain: "Expressions & Equations",
    description:
      "Graph proportional relationships, interpreting the unit rate as the slope of the graph. Compare two different proportional relationships represented in different ways.",
  },

  // ── Mathematics: Geometry ──
  {
    id: "5-g-a-1",
    code: "5.G.A.1",
    subject: "Mathematics",
    gradeLevel: "5",
    domain: "Geometry",
    description:
      "Use a pair of perpendicular number lines, called axes, to define a coordinate system, with the intersection of the lines arranged to coincide with the 0 on each line and a given point in the plane located by using an ordered pair of numbers, called its coordinates.",
  },
  {
    id: "7-g-b-6",
    code: "7.G.B.6",
    subject: "Mathematics",
    gradeLevel: "7",
    domain: "Geometry",
    description:
      "Solve real-world and mathematical problems involving area, volume and surface area of two- and three-dimensional objects.",
  },
  {
    id: "8-g-a-1",
    code: "8.G.A.1",
    subject: "Mathematics",
    gradeLevel: "8",
    domain: "Geometry",
    description:
      "Verify experimentally the properties of rotations, reflections, and translations.",
  },

  // ── Mathematics: Statistics & Probability ──
  {
    id: "6-sp-a-1",
    code: "6.SP.A.1",
    subject: "Mathematics",
    gradeLevel: "6",
    domain: "Statistics & Probability",
    description:
      "Recognize a statistical question as one that anticipates variability in the data related to the question and accounts for it in the answers.",
  },
  {
    id: "7-sp-a-1",
    code: "7.SP.A.1",
    subject: "Mathematics",
    gradeLevel: "7",
    domain: "Statistics & Probability",
    description:
      "Understand that statistics can be used to gain information about a population by examining a sample of the population.",
  },

  // ── Science (NJSLS-S / NGSS-aligned) ──
  {
    id: "ms-ps1-1",
    code: "MS-PS1-1",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "Matter and Its Interactions",
    description:
      "Develop models to describe the atomic composition of simple molecules and extended structures.",
  },
  {
    id: "ms-ps1-2",
    code: "MS-PS1-2",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "Matter and Its Interactions",
    description:
      "Analyze and interpret data on the properties of substances before and after the substances interact to determine if a chemical reaction has occurred.",
  },
  {
    id: "ms-ls1-1",
    code: "MS-LS1-1",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "From Molecules to Organisms",
    description:
      "Conduct an investigation to provide evidence that living things are made of cells; either one cell or many different numbers and types of cells.",
  },
  {
    id: "ms-ls1-5",
    code: "MS-LS1-5",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "From Molecules to Organisms",
    description:
      "Construct a scientific explanation based on evidence for how environmental and genetic factors influence the growth of organisms.",
  },
  {
    id: "ms-ess1-1",
    code: "MS-ESS1-1",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "Earth's Place in the Universe",
    description:
      "Develop and use a model of the Earth-sun-moon system to describe the cyclic patterns of lunar phases, eclipses of the sun and moon, and seasons.",
  },
  {
    id: "ms-ess3-3",
    code: "MS-ESS3-3",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "Earth and Human Activity",
    description:
      "Apply scientific principles to design a method for monitoring and minimizing a human impact on the environment.",
  },
  {
    id: "ms-ets1-1",
    code: "MS-ETS1-1",
    subject: "Science",
    gradeLevel: "6-8",
    domain: "Engineering Design",
    description:
      "Define the criteria and constraints of a design problem with sufficient precision to ensure a successful solution, taking into account relevant scientific principles and potential impacts on people and the natural environment.",
  },

  // ── Social Studies (NJSLS-SS) ──
  {
    id: "ss-6-2-8-civics-1",
    code: "6.2.8.CivicsPI.1",
    subject: "Social Studies",
    gradeLevel: "6-8",
    domain: "Civics, Government, and Human Rights",
    description:
      "Evaluate the impact of citizens, political ideals, and civic participation on the development and sustainability of governments throughout history.",
  },
  {
    id: "ss-6-1-8-geo-1",
    code: "6.1.8.GeoSV.1",
    subject: "Social Studies",
    gradeLevel: "6-8",
    domain: "Geography, People, and the Environment",
    description:
      "Compare and contrast the physical and human geography of various regions and evaluate the impact of geography on the development of societies.",
  },
  {
    id: "ss-6-1-8-econ-1",
    code: "6.1.8.EconET.1",
    subject: "Social Studies",
    gradeLevel: "6-8",
    domain: "Economics, Innovation, and Technology",
    description:
      "Analyze the impact of economic systems on individual decision-making and quality of life in historical and contemporary societies.",
  },
  {
    id: "ss-6-1-8-history-1",
    code: "6.1.8.HistoryCC.1",
    subject: "Social Studies",
    gradeLevel: "6-8",
    domain: "History, Culture, and Perspectives",
    description:
      "Analyze key historical events and their causes and effects from multiple perspectives to understand how they shaped the modern world.",
  },
];

// ─── Forge Challenges ────────────────────────────────────────────────────────

export const challenges: Challenge[] = [
  {
    id: "challenge-1",
    title: "The Livingston Water Crisis",
    description:
      "Students investigate their local watershed, analyze water quality data, and present a water conservation plan to the Livingston Township Council.",
    gradeLevel: "6-7",
    standardIds: [
      "ri-6-1",
      "w-6-1",
      "sl-6-1",
      "6-rp-a-1",
      "6-rp-a-3",
      "6-sp-a-1",
      "ms-ess3-3",
      "ms-ets1-1",
      "ss-6-1-8-geo-1",
    ],
    stages: {
      hook: "What if the water coming out of your tap wasn't safe to drink? How would you know?",
      teach:
        "Watershed systems, water quality metrics (pH, turbidity, dissolved oxygen), ratio/rate calculations for contaminant levels, reading informational texts about water infrastructure.",
      discuss:
        "Should communities have the right to know exactly what's in their water? Who decides what 'safe' means?",
      explore:
        "Students collect and analyze local water data, calculate contamination ratios, read EPA reports, and draft evidence-based arguments.",
      present:
        "Present a water conservation and safety plan to the Township Council with supporting data visualizations.",
    },
  },
  {
    id: "challenge-2",
    title: "Design a Community Garden",
    description:
      "Students design a community garden for a local food desert neighborhood, applying geometry, biology, and persuasive writing to create a real proposal.",
    gradeLevel: "5-6",
    standardIds: [
      "rl-5-1",
      "w-5-1",
      "sl-5-1",
      "5-nf-a-1",
      "5-g-a-1",
      "ms-ls1-5",
      "ms-ets1-1",
      "ss-6-1-8-econ-1",
    ],
    stages: {
      hook: "If your neighborhood had no grocery store within walking distance, where would your food come from?",
      teach:
        "Coordinate grids for garden layout, fractions for soil/seed measurements, plant biology basics, persuasive writing structure.",
      discuss:
        "Should everyone have equal access to fresh food? Whose responsibility is it to make that happen?",
      explore:
        "Students research food deserts, design garden plots on coordinate grids, calculate planting ratios, and write proposals.",
      present:
        "Pitch the garden design to a local community organization with a scale model and written proposal.",
    },
  },
  {
    id: "challenge-3",
    title: "The History Podcast",
    description:
      "Students research a pivotal moment in NJ history, write scripts, and produce a podcast episode for a real audience of community members.",
    gradeLevel: "7-8",
    standardIds: [
      "rl-7-1",
      "ri-7-1",
      "w-7-1",
      "sl-7-1",
      "7-rp-a-2",
      "ss-6-2-8-civics-1",
      "ss-6-1-8-history-1",
    ],
    stages: {
      hook: "What's one thing about your town's history that nobody talks about? Why do some stories get told and others don't?",
      teach:
        "Primary vs. secondary sources, citation methods, narrative structure for audio, proportional reasoning for survey data analysis.",
      discuss:
        "Who gets to decide what history matters? Can telling a forgotten story actually change a community?",
      explore:
        "Students conduct archival research, interview community members, draft and revise scripts, analyze demographic data.",
      present:
        "Publish podcast episodes and host a community listening event.",
    },
  },
  {
    id: "challenge-4",
    title: "Bridge Builders",
    description:
      "Students learn structural engineering principles, apply geometric transformations, and build load-bearing bridges tested in a public showcase.",
    gradeLevel: "8",
    standardIds: [
      "ri-8-1",
      "w-8-1",
      "sl-8-1",
      "8-ee-a-1",
      "8-ee-b-5",
      "8-g-a-1",
      "ms-ps1-2",
      "ms-ets1-1",
    ],
    stages: {
      hook: "Why do some bridges last 2,000 years while others collapse in 20?",
      teach:
        "Geometric transformations (rotations, reflections, translations), exponent properties for force calculations, material properties, technical writing.",
      discuss:
        "When a bridge fails, who is responsible - the engineer, the government, or the company that built it?",
      explore:
        "Students test materials, apply geometric principles to designs, calculate load distributions, and iterate on prototypes.",
      present:
        "Public bridge-testing showcase where community members test the structures and students explain the engineering.",
    },
  },
  {
    id: "challenge-5",
    title: "Cells: The Tiny Machines",
    description:
      "Students investigate cell biology through microscopy, build 3D cell models, and create an educational exhibit for younger students at a local elementary school.",
    gradeLevel: "6",
    standardIds: [
      "ri-6-1",
      "w-6-1",
      "sl-6-1",
      "6-ee-a-1",
      "6-ee-b-6",
      "ms-ls1-1",
      "ms-ps1-1",
    ],
    stages: {
      hook: "You're made of about 37 trillion cells. What are they all doing right now?",
      teach:
        "Cell structure and function, microscope usage, writing numerical expressions, using variables to describe cell division rates.",
      discuss:
        "If every cell in your body is replaced over time, are you still the same person you were seven years ago?",
      explore:
        "Students observe cells under microscopes, calculate division rates using expressions, build accurate 3D models.",
      present:
        "Host a 'Museum of the Cell' exhibit for 3rd and 4th graders at a partner elementary school.",
    },
  },
  {
    id: "challenge-6",
    title: "The Startup Pitch",
    description:
      "Students identify a real problem in their community, develop a product or service solution, build a financial model, and pitch to local business leaders.",
    gradeLevel: "7-8",
    standardIds: [
      "rl-8-1",
      "w-8-1",
      "sl-8-1",
      "7-rp-a-1",
      "7-ee-a-1",
      "7-g-b-6",
      "7-sp-a-1",
      "ms-ets1-1",
      "ss-6-1-8-econ-1",
    ],
    stages: {
      hook: "What's something broken in your neighborhood that adults have just accepted? What if you could fix it?",
      teach:
        "Unit rates and proportional reasoning for pricing, linear expressions for cost modeling, survey design and sampling, area/volume for product design.",
      discuss:
        "Is profit the only measure of a successful business? What does it mean for a business to actually help a community?",
      explore:
        "Students survey the community, build financial projections, prototype solutions, and prepare investor-style pitch decks.",
      present:
        "Pitch Day: present to a panel of local entrepreneurs and business leaders who provide real feedback.",
    },
  },
];

// ─── Student (dummy account) ────────────────────────────────────────────────

export const students: Student[] = [
  {
    id: "student-1",
    name: "Alex Martinez",
    email: "alex@forgeprep.com",
    gradeLevel: "7",
    completedChallengeIds: ["challenge-1", "challenge-3"],
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

export function getStudentStandards(studentId: string): {
  covered: Standard[];
  uncovered: Standard[];
  total: number;
  coveredCount: number;
  percentage: number;
} {
  const student = students.find((s) => s.id === studentId);
  if (!student) throw new Error("Student not found");

  const coveredStandardIds = new Set<string>();
  for (const challengeId of student.completedChallengeIds) {
    const challenge = challenges.find((c) => c.id === challengeId);
    if (challenge) {
      for (const sid of challenge.standardIds) {
        coveredStandardIds.add(sid);
      }
    }
  }

  const covered = standards.filter((s) => coveredStandardIds.has(s.id));
  const uncovered = standards.filter((s) => !coveredStandardIds.has(s.id));

  return {
    covered,
    uncovered,
    total: standards.length,
    coveredCount: covered.length,
    percentage: Math.round((covered.length / standards.length) * 100),
  };
}

export function getStudentChallenges(studentId: string) {
  const student = students.find((s) => s.id === studentId);
  if (!student) return { completed: [], available: [] };

  const completed = challenges.filter((c) =>
    student.completedChallengeIds.includes(c.id)
  );
  const available = challenges.filter(
    (c) => !student.completedChallengeIds.includes(c.id)
  );

  return { completed, available };
}

export function getStandardsBySubject() {
  const grouped: Record<string, Standard[]> = {};
  for (const s of standards) {
    if (!grouped[s.subject]) grouped[s.subject] = [];
    grouped[s.subject].push(s);
  }
  return grouped;
}

export const DUMMY_CREDENTIALS = {
  email: "alex@forgeprep.com",
  password: "forge2026",
};
