// All site content lives here, so updating the portfolio means editing this file only.

const media = (file: string) => new URL(`../assets/media/${file}`, import.meta.url).href

export const links = {
  email: 'vigneshkannaa1996@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vignesh-kannaa/',
  github: 'https://github.com/vignesh-kannaa',
  leetcode: 'https://leetcode.com/vignesh-kannaa',
  cv: 'https://drive.google.com/file/d/1wZc4Uk_mksWLA9OHIRHMksWirJFxpOlp/view?usp=sharing',
  source: 'https://github.com/vignesh-kannaa/portfolio',
}

export const photo = media('vignesh.webp')

export const currentRole = 'Software Engineer II · Goldman Sachs (via Apexon)'

export const heroPhrases = [
  'ships production-grade software',
  'understands AI deeply',
  'turns models into real products',
  'builds clean, reliable services',
]

export const stats = [
  { value: 7, suffix: '+', label: 'years shipping software in fintech & e-commerce' },
  { text: 'MSc', accent: ' AI', label: 'Artificial Intelligence, Aston University' },
  { value: 10, suffix: '+', label: 'AI / ML projects built end to end' },
  { value: 4, suffix: '', label: 'companies, from start-up to Goldman Sachs' },
]

export const navbot = {
  title: 'NavBot: an AI guide you can see',
  kicker: 'Mixed Reality · LLM · MSc AI project',
  headline: 'LUNA, a virtual agent that listens, understands and walks you to where you need to go',
  summary:
    'Indoor spaces like hospitals, airports and malls are hard to navigate with flat 2D maps. NavBot puts a humanoid AI guide into the real world through Microsoft HoloLens.',
  points: [
    'Speak naturally: Azure speech-to-text captures the question, GPT-3.5 on Azure works out what you need',
    'Unity pathfinding over a 3D model of the building plans the route in real time',
    'The virtual character answers with lip-synced speech and leads the way in mixed reality',
  ],
  media: media('navbot.webp'),
  code: 'https://github.com/vignesh-kannaa/mixedreality-Navbot',
  tech: ['HoloLens', 'Unity', 'C#', 'Python', 'GPT-3.5', 'Azure Cognitive Services'],
}

export type Job = {
  role: string
  company: string
  when: string
  logo: string
  highlights: string[]
  more?: string[]
  tech: string[]
}

export const experience: Job[] = [
  {
    role: 'Software Engineer II',
    company: 'Apexon · Client: Goldman Sachs',
    when: 'Jan 2024 — Present',
    logo: media('apexon-logo.webp'),
    highlights: [
      'Build and evolve real-time risk services used across Goldman Sachs business units',
      'Redesigned APIs, queries and caching, making key risk reports **~6× faster**',
    ],
    more: [
      'Led a cross-team initiative to remove a risky platform dependency',
      'Improved reliability of multi-region Kubernetes deployments',
    ],
    tech: ['Java', 'Flink', 'Kafka', 'Kubernetes', 'SQL'],
  },
  {
    role: 'Software Development Engineer',
    company: 'Enqos',
    when: 'May 2021 — Aug 2022',
    logo: media('enqos-logo.webp'),
    highlights: [
      'Led the backend for a subscription-management platform with payment-gateway integration',
      'Automated dunning lifted customer retention by **40%**',
    ],
    more: ['Built KODIE, a digital gift-messaging app'],
    tech: ['Java', 'Spring Boot', 'Payments'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Hyundai',
    when: 'Jul 2019 — May 2021',
    logo: media('hyundai-logo.webp'),
    highlights: [
      'Backend services for the Kia e-commerce platform: bookings, payments, catalogue',
      'Migrated the expense app from AngularJS to Angular, **25% faster** load times',
    ],
    tech: ['Java', 'Angular'],
  },
  {
    role: 'Trainee Software Engineer',
    company: 'Sysbiz Technologies',
    when: 'Jun 2018 — May 2019',
    logo: media('sysbiz-logo.webp'),
    highlights: ['ETL pipelines and sales forecasting, **30% fewer** forecast errors'],
    tech: ['SQL', 'ETL'],
  },
]

export const education = [
  { degree: 'MSc Artificial Intelligence', school: 'Aston University', place: 'Birmingham, UK', year: '2023', logo: media('aston-logo.webp') },
  { degree: 'BE, Engineering', school: 'CEG, Anna University', place: 'Chennai, India', year: '2018', logo: media('annauniversity-logo.webp') },
]

export type Category = 'nlp' | 'ml' | 'cv' | 'data' | 'apps'

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'nlp', label: 'NLP' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'data', label: 'Data' },
  { id: 'apps', label: 'Apps' },
]

export type Project = {
  title: string
  cat: Category
  label: string
  summary: string
  image: string
  tech: string[]
  code: string
  live?: string
}

export const projects: Project[] = [
  { title: 'Stock Bot', cat: 'nlp', label: 'NLP · Chatbot', summary: 'Real-time chatbot for live stock updates and personal portfolio management, deployed on Azure.', image: media('stockBot.webp'), tech: ['Python', 'MySQL', 'Dialogflow'], code: 'https://github.com/vignesh-kannaa/dl-nlp-Stock_Bot', live: 'https://stockwise.azurewebsites.net/' },
  { title: 'Churn Analyzer', cat: 'ml', label: 'ML · Supervised', summary: 'End-to-end churn prediction for banks, from data validation to Azure deployment.', image: media('churncustomer.webp'), tech: ['Python', 'Flask', 'MySQL'], code: 'https://github.com/vignesh-kannaa/ml-Churn-Prediction', live: 'https://churnanalyzerbank.azurewebsites.net/' },
  { title: 'Sentiment Analysis', cat: 'nlp', label: 'NLP · BERT', summary: 'BERT-based polarity classification of movie reviews.', image: media('sentimentanalysis.webp'), tech: ['Python', 'TensorFlow'], code: 'https://github.com/vignesh-kannaa/dl-nlp-Sentiment_analysis_movie_review' },
  { title: 'Review Insights Plugin', cat: 'nlp', label: 'NLP · Research', summary: 'Browser extension design that summarises product and place reviews with sentiment analysis.', image: media('customer-reviews.webp'), tech: ['Python'], code: 'https://github.com/vignesh-kannaa/dl-nlp-Sentiment_analysis_customer_reviews' },
  { title: 'Object Detection', cat: 'cv', label: 'CV · YOLOv7', summary: 'Custom YOLOv7 detector that finds a chosen character in images and video.', image: media('objectDetection.webp'), tech: ['Python', 'YOLO'], code: 'https://github.com/vignesh-kannaa/dl-yolo-Custom_object_detection' },
  { title: 'Anime Prediction', cat: 'cv', label: 'CV · CNN', summary: 'Convolutional neural network that classifies One Piece characters.', image: media('animeprediction.webp'), tech: ['Python', 'TensorFlow'], code: 'https://github.com/vignesh-kannaa/dl-cnn-Anime_Character_Prediction' },
  { title: 'Customer Segmentation', cat: 'ml', label: 'ML · Unsupervised', summary: 'K-means and hierarchical clustering to group customers for targeted marketing.', image: media('customerSegmentation.webp'), tech: ['Python'], code: 'https://github.com/vignesh-kannaa/ml-unsupervised-customer-segmentation' },
  { title: 'Diabetes Prediction', cat: 'ml', label: 'ML · Classification', summary: 'Supervised classifiers compared for predicting diabetes risk.', image: media('diabetes.webp'), tech: ['Python'], code: 'https://github.com/vignesh-kannaa/ml-Diabetes_Prediction' },
  { title: 'Financial Dashboard', cat: 'data', label: 'Data Analysis', summary: 'Power BI dashboard surfacing patterns in financial consumer complaints.', image: media('powerbi.webp'), tech: ['Power BI', 'MySQL'], code: 'https://github.com/vignesh-kannaa/da-Financial_Consumer_Complaints' },
  { title: 'Spot Around', cat: 'apps', label: 'Mobile App', summary: 'App to find and book local freelancers anywhere, any time.', image: media('spotaround.webp'), tech: ['Java', 'Angular', 'MySQL'], code: 'https://github.com/vignesh-kannaa/SpotAround' },
]

export const skillGroups = [
  { title: 'Software Engineering', note: 'Daily drivers', primary: true, items: ['Java', 'Spring Boot', 'Microservices', 'REST', 'GraphQL', 'Node.js'] },
  { title: 'AI & Machine Learning', note: 'MSc AI · built end to end', primary: true, items: ['Python', 'LLMs (GPT)', 'NLP', 'Deep Learning', 'Computer Vision', 'TensorFlow', 'PyTorch'] },
  { title: 'Cloud & Infrastructure', note: 'Ship and run it', primary: false, items: ['Kubernetes', 'Docker', 'Kafka', 'Flink', 'Azure', 'SQL / NoSQL', 'Git'] },
  { title: 'Frontend', note: 'When the job needs it', primary: false, items: ['TypeScript', 'React', 'Angular', 'HTML / CSS'] },
]
