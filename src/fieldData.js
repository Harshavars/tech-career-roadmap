// Field Data - Contains all information about each tech field
// This is the "database" that powers the entire app

export const fieldsData = {
  ai_ml: {
    id: "ai_ml",
    name: "AI & Machine Learning",
    slug: "ai-ml",
    description: "Build intelligent systems that learn from data. AI/ML is transforming every industry.",
    color: "from-blue-500 to-blue-700",
    icon: "🤖",
    demand: "Very High",
    salary: "$120k - $250k+",

    // Latest news sources
    newsSources: [
      { title: "OpenAI releases GPT-5", link: "https://openai.com", date: "2026-04-15" },
      { title: "DeepMind breakthrough in protein folding", link: "https://deepmind.com", date: "2026-04-12" },
      { title: "New RAG techniques improving LLM accuracy", link: "https://arxiv.org", date: "2026-04-10" },
      { title: "Anthropic releases Claude 4", link: "https://anthropic.com", date: "2026-04-08" },
      { title: "Hugging Face launches new model hub", link: "https://huggingface.co", date: "2026-04-05" },
    ],

    // Best courses
    courses: [
      {
        id: 1,
        name: "Machine Learning Specialization",
        provider: "Coursera",
        instructor: "Andrew Ng",
        duration: "3 months",
        level: "Beginner",
        rating: 4.8,
        students: "500k+",
        cost: "$39/month",
        link: "https://coursera.org/specializations/machine-learning-introduction"
      },
      {
        id: 2,
        name: "Deep Learning Specialization",
        provider: "Coursera",
        instructor: "Andrew Ng",
        duration: "5 months",
        level: "Intermediate",
        rating: 4.7,
        students: "300k+",
        cost: "$39/month",
        link: "https://coursera.org/specializations/deep-learning"
      },
      {
        id: 3,
        name: "Fast.ai - Practical Deep Learning",
        provider: "Fast.ai",
        instructor: "Jeremy Howard",
        duration: "7 weeks",
        level: "Intermediate",
        rating: 4.9,
        students: "100k+",
        cost: "Free",
        link: "https://fast.ai"
      },
      {
        id: 4,
        name: "ML Engineering for Production",
        provider: "Coursera",
        instructor: "Andrew Ng",
        duration: "3 months",
        level: "Advanced",
        rating: 4.6,
        students: "50k+",
        cost: "$39/month",
        link: "https://coursera.org/specializations/machine-learning-engineering-for-production-mlops"
      },
    ],

    // Certifications
    certifications: [
      {
        id: 1,
        name: "AWS Certified Machine Learning - Specialty",
        provider: "AWS",
        difficulty: "Advanced",
        cost: "$300",
        prepTime: "2-3 months",
        focus: "ML on AWS, SageMaker, model deployment"
      },
      {
        id: 2,
        name: "Google Cloud Professional Machine Learning Engineer",
        provider: "Google Cloud",
        difficulty: "Advanced",
        cost: "$200",
        prepTime: "2-3 months",
        focus: "ML on GCP, TensorFlow, BigQuery ML"
      },
      {
        id: 3,
        name: "Microsoft Azure AI Engineer Associate",
        provider: "Microsoft",
        difficulty: "Intermediate",
        cost: "$165",
        prepTime: "1-2 months",
        focus: "AI services on Azure, cognitive services"
      },
    ],

    // Top companies hiring
    companies: [
      { name: "OpenAI", location: "San Francisco, NY, London", salaryRange: "$150k-$300k+", role: "ML Engineer" },
      { name: "DeepMind", location: "London, Canada, USA", salaryRange: "$140k-$280k+", role: "Research Engineer" },
      { name: "Google", location: "Mountain View, USA", salaryRange: "$130k-$250k+", role: "ML Engineer" },
      { name: "Meta", location: "Menlo Park, USA", salaryRange: "$120k-$240k+", role: "ML Engineer" },
      { name: "Microsoft", location: "Redmond, USA", salaryRange: "$110k-$220k+", role: "AI Engineer" },
      { name: "Apple", location: "Cupertino, USA", salaryRange: "$115k-$230k+", role: "ML Engineer" },
      { name: "Anthropic", location: "San Francisco", salaryRange: "$140k-$280k+", role: "ML Engineer" },
    ],

    // Industry leaders to follow
    leaders: [
      {
        id: 1,
        name: "Yann LeCun",
        title: "Chief AI Scientist at Meta",
        twitter: "@ylecun",
        linkedin: "yann-lecun",
        focus: "Deep Learning, AI Architecture",
        why: "Pioneer of convolutional neural networks, one of the most cited AI researchers"
      },
      {
        id: 2,
        name: "Demis Hassabis",
        title: "CEO of DeepMind",
        twitter: "@demishassabis",
        linkedin: "demis-hassabis",
        focus: "AI for Science, Protein Folding",
        why: "Created AlphaFold, revolutionizing biology with AI"
      },
      {
        id: 3,
        name: "Andrew Ng",
        title: "AI Pioneer & Educator",
        twitter: "@andrewng",
        linkedin: "andrew-ng",
        focus: "ML Education, MLOps",
        why: "Taught machine learning to millions, practical ML expert"
      },
      {
        id: 4,
        name: "Sam Altman",
        title: "CEO of OpenAI",
        twitter: "@sama",
        linkedin: "sama",
        focus: "Large Language Models, AI Safety",
        why: "Leading the LLM revolution with GPT models"
      },
    ],
  },

  web3: {
    id: "web3",
    name: "Web3 & Blockchain",
    slug: "web3",
    description: "Build decentralized applications and smart contracts. The future of the internet.",
    color: "from-purple-500 to-purple-700",
    icon: "⛓️",
    demand: "High",
    salary: "$100k - $200k+",

    newsSources: [
      { title: "Bitcoin hits new ATH", link: "https://bitcoin.org", date: "2026-04-15" },
      { title: "Ethereum Shanghai upgrade impact", link: "https://ethereum.org", date: "2026-04-12" },
      { title: "New L2 solutions gaining adoption", link: "https://layer2beat.com", date: "2026-04-10" },
      { title: "Web3 developer tools mature", link: "https://hardhat.org", date: "2026-04-08" },
    ],

    courses: [
      {
        id: 1,
        name: "Ethereum and Solidity Masterclass",
        provider: "Udemy",
        instructor: "Stephen Grider",
        duration: "8 weeks",
        level: "Beginner",
        rating: 4.7,
        students: "200k+",
        cost: "$15",
        link: "https://udemy.com"
      },
      {
        id: 2,
        name: "Complete Web3 Development Course",
        provider: "Udemy",
        instructor: "Clément Gauthier",
        duration: "10 weeks",
        level: "Intermediate",
        rating: 4.6,
        students: "150k+",
        cost: "$15",
        link: "https://udemy.com"
      },
    ],

    certifications: [
      {
        id: 1,
        name: "Certified Ethereum Developer",
        provider: "Consensys Academy",
        difficulty: "Intermediate",
        cost: "Free",
        prepTime: "2-3 months",
        focus: "Solidity, Smart Contracts, Ethereum"
      },
    ],

    companies: [
      { name: "Coinbase", location: "San Francisco", salaryRange: "$100k-$200k+", role: "Blockchain Engineer" },
      { name: "OpenSea", location: "San Francisco", salaryRange: "$120k-$200k+", role: "Smart Contract Engineer" },
      { name: "Uniswap", location: "Remote", salaryRange: "$110k-$200k+", role: "Protocol Engineer" },
    ],

    leaders: [
      {
        id: 1,
        name: "Vitalik Buterin",
        title: "Creator of Ethereum",
        twitter: "@VitalikButerin",
        linkedin: "vitalik-buterin",
        focus: "Ethereum, Cryptography, Consensus",
        why: "Built Ethereum, shaping Web3 fundamentals"
      },
    ],
  },

  cloud: {
    id: "cloud",
    name: "Cloud Engineering",
    slug: "cloud",
    description: "Design and build scalable cloud infrastructure. AWS, GCP, Azure dominate the market.",
    color: "from-green-500 to-green-700",
    icon: "☁️",
    demand: "Very High",
    salary: "$110k - $220k+",

    newsSources: [
      { title: "AWS launches new services", link: "https://aws.amazon.com", date: "2026-04-15" },
      { title: "Kubernetes 2.0 released", link: "https://kubernetes.io", date: "2026-04-10" },
    ],

    courses: [
      {
        id: 1,
        name: "AWS Certified Solutions Architect",
        provider: "A Cloud Guru",
        instructor: "Adrian Cantrill",
        duration: "40 hours",
        level: "Intermediate",
        rating: 4.9,
        students: "500k+",
        cost: "$29/month",
        link: "https://acloudguru.com"
      },
    ],

    certifications: [
      {
        id: 1,
        name: "AWS Certified Solutions Architect - Associate",
        provider: "AWS",
        difficulty: "Intermediate",
        cost: "$150",
        prepTime: "2 months",
        focus: "AWS architecture, design, scalability"
      },
    ],

    companies: [
      { name: "Amazon", location: "Seattle, USA", salaryRange: "$120k-$250k+", role: "Cloud Engineer" },
      { name: "Google Cloud", location: "Mountain View, USA", salaryRange: "$115k-$240k+", role: "Cloud Architect" },
      { name: "Microsoft Azure", location: "Redmond, USA", salaryRange: "$110k-$230k+", role: "Cloud Engineer" },
    ],

    leaders: [
      {
        id: 1,
        name: "Adrian Cantrill",
        title: "Cloud Architect & Educator",
        twitter: "@adriancantrill",
        linkedin: "adriancantrill",
        focus: "AWS, Cloud Architecture",
        why: "One of the best cloud educators, clear explanations"
      },
    ],
  },

  cybersecurity: {
    id: "cybersecurity",
    name: "Cybersecurity",
    slug: "cybersecurity",
    description: "Protect systems, networks, and data. Critical for every organization.",
    color: "from-red-500 to-red-700",
    icon: "🔐",
    demand: "Very High",
    salary: "$100k - $200k+",

    newsSources: [
      { title: "New cybersecurity threats emerge", link: "https://cisa.gov", date: "2026-04-15" },
    ],

    courses: [
      {
        id: 1,
        name: "CompTIA Security+",
        provider: "Udemy",
        instructor: "Professor Messer",
        duration: "6 weeks",
        level: "Beginner",
        rating: 4.8,
        students: "400k+",
        cost: "$15",
        link: "https://udemy.com"
      },
    ],

    certifications: [
      {
        id: 1,
        name: "CompTIA Security+",
        provider: "CompTIA",
        difficulty: "Beginner",
        cost: "$370",
        prepTime: "1 month",
        focus: "Network security, cryptography, risk management"
      },
    ],

    companies: [
      { name: "Crowdstrike", location: "Sunnyvale, USA", salaryRange: "$110k-$200k+", role: "Security Engineer" },
    ],

    leaders: [
      {
        id: 1,
        name: "John Hammond",
        title: "Security Researcher",
        twitter: "@jispowered",
        linkedin: "john-hammond",
        focus: "Bug Bounty, Hacking, Education",
        why: "Makes cybersecurity accessible and fun"
      },
    ],
  },

  devops: {
    id: "devops",
    name: "DevOps & Infrastructure",
    slug: "devops",
    description: "Build and manage infrastructure, CI/CD pipelines, containerization. Essential for modern development.",
    color: "from-orange-500 to-orange-700",
    icon: "🚀",
    demand: "Very High",
    salary: "$110k - $230k+",

    newsSources: [
      { title: "Docker 5.0 released with new features", link: "https://docker.com", date: "2026-04-15" },
    ],

    courses: [
      {
        id: 1,
        name: "Docker & Kubernetes Complete Guide",
        provider: "Udemy",
        instructor: "Stephen Grider",
        duration: "22 hours",
        level: "Intermediate",
        rating: 4.8,
        students: "300k+",
        cost: "$15",
        link: "https://udemy.com"
      },
    ],

    certifications: [
      {
        id: 1,
        name: "Kubernetes Application Developer (CKAD)",
        provider: "Linux Foundation",
        difficulty: "Intermediate",
        cost: "$395",
        prepTime: "2 months",
        focus: "Kubernetes, containerization, deployment"
      },
    ],

    companies: [
      { name: "GitLab", location: "Remote", salaryRange: "$120k-$220k+", role: "DevOps Engineer" },
      { name: "HashiCorp", location: "San Francisco", salaryRange: "$115k-$215k+", role: "Infrastructure Engineer" },
    ],

    leaders: [
      {
        id: 1,
        name: "Kelsey Hightower",
        title: "Staff Engineer at Google Cloud",
        twitter: "@kelseyhightower",
        linkedin: "kelsey-hightower",
        focus: "Kubernetes, Cloud Infrastructure",
        why: "Kubernetes evangelist, excellent educator"
      },
    ],
  },

  data_eng: {
    id: "data_eng",
    name: "Data Engineering",
    slug: "data-engineering",
    description: "Build data pipelines, data warehouses, and analytics infrastructure. Every company needs data engineers.",
    color: "from-cyan-500 to-cyan-700",
    icon: "📊",
    demand: "Very High",
    salary: "$110k - $240k+",

    newsSources: [
      { title: "Apache Spark 4.0 released", link: "https://spark.apache.org", date: "2026-04-15" },
    ],

    courses: [
      {
        id: 1,
        name: "Data Engineering with Apache Spark",
        provider: "Udemy",
        instructor: "Chandan Singh",
        duration: "20 hours",
        level: "Intermediate",
        rating: 4.7,
        students: "150k+",
        cost: "$15",
        link: "https://udemy.com"
      },
    ],

    certifications: [
      {
        id: 1,
        name: "Databricks Certified Data Engineer",
        provider: "Databricks",
        difficulty: "Intermediate",
        cost: "Free exam",
        prepTime: "3 months",
        focus: "Data engineering, Spark, Delta Lake"
      },
    ],

    companies: [
      { name: "Databricks", location: "San Francisco", salaryRange: "$130k-$240k+", role: "Data Engineer" },
      { name: "Stripe", location: "San Francisco", salaryRange: "$130k-$250k+", role: "Data Engineer" },
    ],

    leaders: [
      {
        id: 1,
        name: "Matei Zaharia",
        title: "Creator of Apache Spark",
        twitter: "@matei_zaharia",
        linkedin: "matei-zaharia",
        focus: "Distributed Computing, Big Data",
        why: "Built Spark, leader in big data processing"
      },
    ],
  },
};

// Helper function to get a single field
export const getField = (fieldId) => fieldsData[fieldId];

// Helper function to get all field names
export const getAllFields = () => Object.values(fieldsData);

// Helper function to get field by slug
export const getFieldBySlug = (slug) =>
  Object.values(fieldsData).find(f => f.slug === slug);
