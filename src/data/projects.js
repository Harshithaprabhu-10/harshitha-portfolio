/**
 * All project content lives here. Every claim below was checked against the actual
 * GitHub repositories (README, manifests, source). Items the repos could not confirm
 * are left out and listed as "NEEDS CONFIRMATION" in comments, so visitors never see
 * guesses. Sections with no data (e.g. `outcome`) are hidden in the modal.
 *
 * To add screenshots: drop files into public/images/projects/ and list them in `images`.
 * To add a live demo: set `liveUrl` (the button only appears when it is set).
 */

export const groups = {
  fullstack: 'Full Stack / Software Development',
  aiml: 'AI / Machine Learning',
  visualization: 'Interactive Visualization',
};

export const projects = [
  /* ------------------------------------------------------------------ EventSphere */
  {
    id: 'eventsphere',
    title: 'EventSphere',
    fullTitle: 'EventSphere: Full-Stack Event Management and Registration Platform',
    category: 'Full Stack Development',
    group: 'fullstack',
    featured: true,
    projectType: 'Solo Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/EventSphere',
    liveUrl: null, // README: the EC2 demo "may not be continuously available", so no public link is shown.
    cardDescription:
      'A full-stack event platform with concurrency-safe registration, automated waitlists and QR-based attendee check-in.',
    cardTech: ['React', 'Node.js', 'MongoDB', 'Docker'],
    thumbnail: '/images/projects/eventsphere-home.webp',
    images: [
      { src: '/images/projects/eventsphere-home.webp', alt: 'EventSphere home page listing events with seat availability', caption: 'Event listing with live seat availability' },
      { src: '/images/projects/eventsphere-ci.webp', alt: 'GitHub Actions pipeline running backend tests, Docker builds and an AWS EC2 deployment', caption: 'GitHub Actions: tests, Docker builds and deployment to AWS EC2' },
    ],
    description:
      'EventSphere lets organizers publish events and attendees register for them, with the hard parts handled on the server. Seats are claimed atomically so the last seat can never be double-booked, cancellations automatically promote the next person on the waitlist, and every confirmed registration gets a unique QR code that organizers scan at the door. The app runs as two Docker containers behind Nginx on AWS EC2 and is deployed by a GitHub Actions pipeline.',
    problem:
      'When several people try to register for the last seat of an event at the same moment, a simple read-check-write flow can oversell it. Organizers also need a reliable way to handle cancellations and to verify who actually attends.',
    objective:
      'Build an event platform where registration stays correct under concurrent load, waitlists run automatically, access is role-based, and the whole system is tested, containerized and deployed automatically.',
    techStack: [
      { label: 'Frontend', items: ['React', 'Vite', 'React Router', 'Axios', 'html5-qrcode'] },
      { label: 'Backend', items: ['Node.js', 'Express', 'Mongoose', 'JWT', 'Zod', 'bcrypt', 'Resend'] },
      { label: 'Database', items: ['MongoDB Atlas'] },
      { label: 'DevOps', items: ['Docker', 'Docker Compose', 'Nginx', 'AWS EC2', 'GitHub Actions'] },
      { label: 'Testing', items: ['Jest', 'Supertest', 'mongodb-memory-server', 'Artillery'] },
    ],
    features: [
      'Concurrency-safe registration using atomic database operations',
      'Automatic waitlist when an event is full, with promotion on cancellation',
      'Role-based access for Admin, Organizer and Attendee',
      'QR-code check-in with a camera scanner or manual token entry',
      'Email notifications for registration confirmation and waitlist promotion',
      'Automated tests and CI/CD deployment',
    ],
    implementation: [
      'Seats are claimed with a single conditional findOneAndUpdate on seatsLeft, so the check and the decrement happen as one atomic database operation.',
      'Registrations live in their own collection with a compound unique index on user and event, which blocks duplicate registrations at the database level.',
      'Cancelling a confirmed registration atomically promotes the next waitlisted user and triggers a confirmation email.',
      'Each registration carries a unique cryptographic token rendered as a QR code. Duplicate check-ins are rejected.',
      'JWT middleware re-validates the user on every protected request, Zod validates write endpoints, auth routes are rate limited and Helmet sets security headers.',
      'The frontend is built with a multi-stage Docker build and served by Nginx, which also proxies /api to the backend container.',
    ],
    contributions: [
      'Designed the three-collection data model and the REST API.',
      'Implemented atomic seat claiming, the waitlist flow, role-based access control and QR check-in.',
      'Wrote the Jest and Supertest suite (9 tests) plus a custom concurrency script and Artillery load tests.',
      'Containerized the app with Docker Compose and Nginx and set up GitHub Actions to test, build and deploy to AWS EC2.',
    ],
    challenges: [
      { challenge: 'Preventing overbooking when many users register at once', solution: 'Moved the seat check and decrement into one conditional findOneAndUpdate, then verified it with a concurrency script and Artillery load testing.' },
      { challenge: 'Keeping the waitlist consistent after cancellations', solution: 'Promoted the next waitlisted user in the same atomic flow so a seat is never double-counted.' },
      { challenge: 'Email sending slowing down API responses', solution: 'Sent notifications fire-and-forget so HTTP responses are never blocked by the mail provider.' },
      { challenge: 'Testing auth routes while rate limiting is active', solution: 'Disabled the limiter in the test environment through NODE_ENV=test and a skip() callback.' },
    ],
    outcome: [
      'Deployed to AWS EC2 with Docker Compose and Nginx, and updated automatically by GitHub Actions on every push to main.',
      'Under a sustained 20 requests per second Artillery test, successful requests had an 84 ms median and 176 ms p95 latency.',
    ],
  },

  /* ----------------------------------------------------------------------- HearMe */
  {
    id: 'hearme',
    title: 'HearMe',
    fullTitle: 'HearMe: Assistive Communication Mobile Application',
    category: 'Mobile Development / Accessibility Technology',
    group: 'fullstack',
    featured: true,
    projectType: 'Team Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/Mini-Project',
    liveUrl: null,
    cardDescription:
      'A React Native app that helps deaf and mute users communicate through speech transcription, text-to-speech, voice calls and emergency SOS.',
    cardTech: ['React Native', 'Gemini API', 'Socket.IO', 'Agora SDK'],
    thumbnail: '/images/projects/hearme.png',
    images: [
    { src: '/images/projects/hearme.png', alt: 'HearMe app screen', caption: 'HearMe conversation screen' },
    ],
    description:
      'HearMe is a mobile app designed to make everyday communication more accessible for deaf and mute users. A conversation screen transcribes speech to text with the Gemini API and lets the user speak typed or emoji-built sentences aloud with text-to-speech. The app also offers voice calling, an emergency SOS that prepares a location message for saved contacts, and sign-language lessons with quizzes.',
    problem:
      'Communication barriers between deaf or mute people and the hearing people around them can make everyday tasks and emergencies harder to handle.',
    objective:
      'Improve communication accessibility with speech transcription, text-to-speech, real-time calling and emergency assistance in one mobile app.',
    techStack: [
      { label: 'Mobile', items: ['React Native', 'React Navigation'] },
      { label: 'AI', items: ['Gemini API (speech transcription)'] },
      { label: 'Real-time', items: ['Socket.IO', 'Agora SDK'] },
      { label: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Nodemailer'] },
    ],
    features: [
      'Speech-to-text: audio is recorded on the device and transcribed with the Gemini API',
      'Text-to-speech: typed text and emoji-built sentences can be spoken aloud',
      'Voice calling with the Agora SDK, with Socket.IO handling incoming, accepted and rejected calls',
      'Emergency SOS that prepares an SMS with a Google Maps link to the current GPS location for saved emergency contacts',
      'Sign-language learning lessons with quizzes and a match-the-following activity',
      'JWT authentication and email OTP password recovery',
    ],
    implementation: [
      'The conversation screen records audio with the device audio API and sends it to the Gemini API for transcription.',
      'Text-to-speech uses the device speech synthesis and is also used to read out vocabulary in the learning modules.',
      'Users register their phone number with the Socket.IO server, which routes call requests and responses between them. The backend issues Agora access tokens for each call channel.',
      'Authentication uses JWT-protected routes, and password reset sends a one-time code by email through Nodemailer.',
    ],
    teamNote: 'HearMe was built as a team project. The calling, SOS and authentication features were built by teammates.',
    contributions: [
      'Integrated the Gemini API for speech-to-text transcription.',
      'Implemented the text-to-speech functionality.',
      'Built parts of the sign-language learning modules.',
    ],
    // NEEDS CONFIRMATION: challenges and outcome (none can be verified from the repository).
    challenges: [],
    outcome: [],
  },

  /* --------------------------------------------------------------------- SafeSpace */
  {
    id: 'safespace',
    title: 'SafeSpace',
    fullTitle: 'SafeSpace: AI-Based Ragging Detection System',
    category: 'Artificial Intelligence / Computer Vision',
    group: 'aiml',
    featured: true,
    projectType: 'Solo Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/SafeSpace',
    liveUrl: null,
    cardDescription:
      'A computer vision system that classifies video frames as normal or ragging activity and plays an alert in real time.',
    cardTech: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV'],
    thumbnail: null, // NEEDS CONFIRMATION: add a screenshot of the detector window.
    images: [],
    description:
      'SafeSpace uses a YOLOv8 classification model trained on a custom dataset of video frames to tell normal activity apart from ragging-related activity. It works on video files and a live webcam, overlays the predicted class with its confidence, and plays an alert sound when ragging is detected.',
    problem:
      'Campus surveillance footage is hard to monitor continuously, so incidents of ragging can go unnoticed until after they happen.',
    objective:
      'Automatically classify frames as normal or ragging and raise an alert in real time from video or webcam input.',
    techStack: [
      { label: 'AI / ML', items: ['YOLOv8 (Ultralytics)', 'PyTorch'] },
      { label: 'Computer vision', items: ['OpenCV'] },
      { label: 'Language and tools', items: ['Python', 'Playsound', 'Google Colab'] },
    ],
    features: [
      'Video frame extraction for building the training and validation dataset',
      'YOLOv8 classification into normal and ragging categories',
      'Inference on live webcam or video files with class and confidence overlay',
      'Automated alert sound when ragging is detected',
    ],
    implementation: [
      'A frame extraction script samples one in every ten frames from labelled videos into train and validation folders.',
      'A YOLOv8 medium classification model was trained with data augmentation on Google Colab.',
      'The inference script runs the model on each frame, draws the label and confidence, and triggers an alert when the ragging class is predicted.',
    ],
    contributions: [
      'Built the full pipeline: frame extraction, model training and real-time inference.',
      'Implemented the alert logic and the webcam and video input handling.',
    ],
    challenges: [
      { challenge: 'An alert that keeps firing on every frame', solution: 'Added a cooldown between alerts so the sound does not repeat continuously.' },
      { challenge: 'Playing audio without freezing the video feed', solution: 'Played the alert sound in a background thread.' },
    ],
    // NEEDS CONFIRMATION: accuracy. The README says about 98% after 5 epochs, but its training command uses 10 epochs, so no metric is published.
    outcome: [],
  },

  /* ----------------------------------------------------------------------- EndoNet */
  {
    id: 'endonet',
    title: 'EndoNet',
    fullTitle: 'EndoNet: Explainable Endometrium Classifier',
    category: 'AI/ML / Deep Learning / Explainable AI',
    group: 'aiml',
    featured: true,
    projectType: 'Solo Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/Explainable-Endometrium-Classifier',
    liveUrl: null,
    cardDescription:
      'An explainable ConvNeXt-Tiny and ResNet-50 ensemble that classifies endometrial histopathology images and shows why with Grad-CAM.',
    cardTech: ['Python', 'ConvNeXt-Tiny', 'ResNet-50', 'Grad-CAM'],
    thumbnail: '/images/projects/endonet-app.webp',
    images: [
      { src: '/images/projects/endonet-app.webp', alt: 'EndoNet Gradio app showing class probabilities and Grad-CAM heatmaps', caption: 'Gradio interface: probabilities, summary and Grad-CAM heatmaps' },
      { src: '/images/projects/endonet-confusion-matrix.webp', alt: 'Confusion matrix of the ensemble on the validation set', caption: 'Confusion matrix of the ensemble' },
      { src: '/images/projects/endonet-roc-curve.webp', alt: 'ROC curves of the ensemble for each class', caption: 'ROC curves per class' },
    ],
    description:
      'EndoNet classifies microscopic endometrial tissue images into four classes (adenocarcinoma, hyperplasia, polyp and normal endometrium) with a weighted ensemble of ConvNeXt-Tiny and ResNet-50. A Gradio app shows class probabilities, Grad-CAM heatmaps for the ensemble and for each model, numbered hot regions, and a plain-language explanation of confidence and model agreement. It is a research tool, not a diagnostic one.',
    problem:
      'Deep-learning classifiers for pathology images are hard to trust when they return only a label. Reviewers need to see which regions of the image drove a prediction.',
    objective:
      'Classify four endometrial tissue types accurately and make every prediction explainable through visual and written explanations.',
    techStack: [
      { label: 'Models', items: ['ConvNeXt-Tiny', 'ResNet-50'] },
      { label: 'Explainability', items: ['Grad-CAM'] },
      { label: 'Frameworks', items: ['PyTorch', 'timm', 'torchvision', 'OpenCV', 'NumPy'] },
      { label: 'Interface', items: ['Gradio', 'Python'] },
    ],
    features: [
      'Four-class histopathology image classification with percentage scores',
      'Weighted ensemble of ConvNeXt-Tiny and ResNet-50',
      'Grad-CAM heatmaps for the ensemble, ConvNeXt only and ResNet only',
      'Numbered hot regions with location, area, share of attention and the model driving each one',
      'Plain-language summary of confidence margin, model agreement and attention overlap',
      'Warning when a highlighted region looks like empty space or background',
    ],
    implementation: [
      'ConvNeXt-Tiny is a pretrained timm model fine-tuned at 256 x 256 with Adam, rotation, flip, crop and colour-jitter augmentation.',
      'ResNet-50 uses a replaced final layer with dropout (0.75) followed by a four-class linear layer.',
      'Softmax outputs are blended as w x ConvNeXt + (1 - w) x ResNet, with w searched from 0.05 to 0.95 on the validation set. The chosen setting is 0.50.',
      'Grad-CAM is computed on the last ConvNeXt stage and the last ResNet block. The ensemble heatmap uses the same weights as the prediction.',
      'Training and inference share the same preprocessing, so predictions are consistent.',
    ],
    contributions: [
      'Trained the ConvNeXt-Tiny model and combined it with a ResNet-50 model in a weighted ensemble.',
      'Ran the ensemble weight search and evaluated results with a confusion matrix and ROC curves.',
      'Implemented Grad-CAM for both networks, the hot-region analysis and the Gradio interface.',
    ],
    challenges: [
      { challenge: 'Choosing how to combine two models', solution: 'Searched ensemble weights from 0.05 to 0.95 on the validation set. Accuracy dropped sharply below a ConvNeXt weight of 0.45, so the final blend uses 0.50 / 0.50.' },
      { challenge: 'Keeping predictions consistent between training and the app', solution: 'Used the same preprocessing at inference as in training, since extra normalization would change the outputs.' },
      { challenge: 'Making heatmaps easier to read', solution: 'Turned each heatmap into numbered regions with location, area, share of attention and the model that drives it.' },
    ],
    outcome: [
      'The 0.50 / 0.50 ensemble reaches 83.43% validation accuracy, and accuracy stays around 83% for any ConvNeXt weight of 0.50 or more.',
    ],
  },

  /* ------------------------------------------------------------------ SatelliteHub */
  {
    id: 'satellitehub',
    title: 'SatelliteHub',
    fullTitle: 'SatelliteHub: Satellite Information Management System',
    category: 'Full Stack Development / Database Management',
    group: 'fullstack',
    featured: false,
    projectType: 'Solo Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/SatelliteHub',
    liveUrl: null,
    cardDescription:
      'A database-first satellite management system with MySQL triggers, scheduled events, reports and a 3D globe.',
    cardTech: ['Node.js', 'Express', 'MySQL', 'Three.js'],
    thumbnail: null, // NEEDS CONFIRMATION: add screenshots of the dashboard, report and globe pages.
    images: [],
    description:
      'SatelliteHub stores and manages satellite data (core details, orbits, launches and functions) in MySQL, exposes it through an Express REST API, and presents it in a plain HTML, CSS and JavaScript interface with a dashboard, searchable catalog, reports and a Three.js globe. The database schema, triggers and scheduled events were designed first and the backend and frontend were built on top.',
    problem:
      'Satellite data spans several related entities such as orbits, launches and functions, and needs a structure that keeps it consistent, auditable and easy to explore.',
    objective:
      'Design the database first, automate bookkeeping inside it, then build an API and an interface on top.',
    techStack: [
      { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'Three.js'] },
      { label: 'Backend', items: ['Node.js', 'Express', 'mysql2'] },
      { label: 'Database', items: ['MySQL'] },
    ],
    features: [
      'Add, view, edit and manage satellites with Active or Inactive status',
      'Orbit (LEO, MEO, GEO, HEO) and launch mission tracking',
      'Search, filtering and CSV export of satellite data',
      'Triggers that log every satellite insert and update',
      'A scheduled event that marks very old satellites inactive',
      'Reports with Chart.js charts and a 3D globe view',
    ],
    implementation: [
      'Six tables: Satellite, Orbit, Launch, Functionality, Satellite_Functionality and Satellite_Log.',
      'Insert and update triggers write to Satellite_Log, and a daily scheduled event marks very old satellites as inactive.',
      'An Express REST API exposes satellite, orbit, launch, functionality and relation routes on top of mysql2.',
      'The frontend pages (dashboard, catalog, add, edit, report, globe) call the API from plain JavaScript modules.',
    ],
    contributions: [
      'Designed the schema, triggers and scheduled event.',
      'Built the Express API and every frontend page, including the Chart.js reports and the Three.js globe.',
    ],
    // NEEDS CONFIRMATION: challenges and outcome.
    challenges: [],
    outcome: [],
  },

  /* ------------------------------------------------------------ IgnisVisualization */
  {
    id: 'ignis',
    title: 'IgnisVisualization',
    fullTitle: 'IgnisVisualization: Interactive Wildfire Simulation',
    category: 'Interactive Visualization / 3D Web Development',
    group: 'visualization',
    featured: false,
    projectType: 'Solo Project',
    repoUrl: 'https://github.com/Harshithaprabhu-10/IgnisVisualization',
    liveUrl: null, // Add a hosted link (e.g. GitHub Pages or Vercel) here when available.
    cardDescription:
      'An interactive 3D wildfire simulation with wind-driven spread, ember transport, suppression zones and risk heatmaps.',
    cardTech: ['JavaScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    thumbnail: '/images/projects/Ignis.png',
    images: [
    { src: '/images/projects/Ignis.png', alt: 'IgnisVisualization 3D wildfire simulation', caption: 'Wildfire spreading through the 3D forest' },
      ],
    description:
      'IgnisVisualization is a real-time, browser-based wildfire simulation. A procedurally generated forest burns according to wind, humidity and distance, embers can start new fires downwind, and click-placed suppression zones slow the spread. Houses with defensible space, a ground heatmap and a live dashboard show the risk. It needs no build step.',
    problem:
      'Wildfire spread depends on wind, humidity and vegetation together, which is hard to understand from static diagrams.',
    objective:
      'Let people change conditions and interventions and watch how fire spreads and how risk changes.',
    techStack: [
      { label: 'Graphics and motion', items: ['Three.js', 'GSAP'] },
      { label: 'Frontend', items: ['JavaScript (ES modules)', 'Tailwind CSS'] },
    ],
    features: [
      'Interactive 3D forest simulation with procedural, instanced trees',
      'Wind-based fire propagation with adjustable speed, direction and humidity',
      'Ember particle effects that can ignite spot fires',
      'Up to five click-placed fire suppression zones',
      'Risk heatmap and spread-radius overlays, plus house risk with defensible space',
      'Day and night lighting, live labels and a dashboard with a wind compass',
    ],
    implementation: [
      'Fire spread is a probabilistic cellular automaton influenced by wind, humidity and distance.',
      'Embers use a 1,200-particle ring buffer with trails, and wind drives where they land.',
      'Suppression zones reduce spread probability by up to 80%, and the heatmap is drawn as a canvas texture on the ground.',
      'Raycasting powers click-to-ignite and click-to-suppress, and the code is split into focused systems (forest, fire, wind, ember, suppression, houses, heatmap, labels, UI).',
    ],
    contributions: [
      'Designed and built the simulation, the 3D scene and the control dashboard.',
      'Implemented the fire, wind, ember, suppression and heatmap systems.',
    ],
    // NEEDS CONFIRMATION: challenges and outcome.
    challenges: [],
    outcome: [],
  },
];
