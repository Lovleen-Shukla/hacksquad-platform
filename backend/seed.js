// backend/seed.js
// Idempotent database seeder for HackSquad demo users, teams, messages, notifications, and reviews.
// Usage:
//   node seed.js          -> Seeds demo data (skips if demo@hacksquad.dev already exists)
//   node seed.js --reset  -> Clears existing seed documents and re-seeds fresh data

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Team = require('./models/Team');
const Message = require('./models/Message');
const Notification = require('./models/Notification');
const Review = require('./models/Review');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hacksquad';
const RESET = process.argv.includes('--reset');

const DEMO_PASSWORD = 'Password123!';

const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);
const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000);

const seedUsersData = [
  {
    username: 'aarav_sharma',
    email: 'demo@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Aarav',
      lastName: 'Sharma',
      bio: 'Full-stack engineer & AI tinkerer passionate about shipping 48-hour prototypes that feel like real products. Love pairing clean React UIs with fast Node/Python backends.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aarav&backgroundColor=6366f1',
      location: 'Bengaluru, India',
      university: 'IIT Delhi',
      yearOfStudy: 'Senior',
      major: 'Computer Science',
      skills: ['React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'LangChain', 'TailwindCSS'],
      interests: ['AI Agents', 'Developer Tools', 'FinTech', 'ClimateTech'],
      experience: '3+ years building full-stack apps, 6 hackathons won/finalist',
      github: 'https://github.com/aarav-sharma-demo',
      linkedin: 'https://linkedin.com/in/aarav-sharma-demo',
      leetcode: 'https://leetcode.com/aarav_sharma',
      portfolio: 'https://aaravsharma.dev',
      devpost: 'https://devpost.com/aarav_sharma',
      achievements: [
        {
          title: '1st Place — Smart India Hackathon',
          description: 'Built an offline-first rural triage assistant powered by quantized LLMs and voice input.',
          date: daysFromNow(-120),
          link: 'https://devpost.com'
        },
        {
          title: 'Best AI Hack — HackMIT',
          description: 'Shipped an autonomous PR reviewer that flags security regressions in real time.',
          date: daysFromNow(-260),
          link: 'https://github.com'
        }
      ],
      projects: [
        {
          name: 'PromptPulse',
          description: 'Real-time evaluation dashboard for LLM prompt chains with latency and hallucination scoring.',
          techStack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'],
          github: 'https://github.com/aarav-sharma-demo/promptpulse',
          demo: 'https://promptpulse.demo'
        },
        {
          name: 'DevSync Live',
          description: 'Collaborative browser scratchpad with multiplayer cursors and instant WebSocket sync.',
          techStack: ['React', 'Socket.IO', 'Express', 'MongoDB'],
          github: 'https://github.com/aarav-sharma-demo/devsync-live',
          demo: 'https://devsync.demo'
        }
      ],
      hackathonsAttended: [
        {
          name: 'Smart India Hackathon 2025',
          position: 'Winner (1st Place)',
          project: 'GramCare AI',
          date: daysFromNow(-120)
        },
        {
          name: 'HackMIT 2025',
          position: 'Best AI Hack',
          project: 'SentinelPR',
          date: daysFromNow(-260)
        }
      ]
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'advanced',
      communicationStyle: 'Daily stand-ups & Discord huddles',
      availability: 'Weekends & hackathon sprints',
      timezone: 'IST (UTC+5:30)'
    }
  },
  {
    username: 'priya_patel',
    email: 'priya.patel@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Priya',
      lastName: 'Patel',
      bio: 'ML engineer focusing on computer vision, multimodal RAG, and turning messy datasets into crisp, demo-ready APIs.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya&backgroundColor=06b6d4',
      location: 'San Francisco, CA',
      university: 'UC Berkeley',
      yearOfStudy: 'Graduate',
      major: 'Data Science & AI',
      skills: ['Python', 'PyTorch', 'FastAPI', 'OpenCV', 'RAG', 'Docker', 'AWS'],
      interests: ['Healthcare AI', 'ClimateTech', 'EdTech', 'Robotics'],
      experience: 'ML Intern at scale-up, published 2 workshop papers',
      github: 'https://github.com/priya-patel-demo',
      linkedin: 'https://linkedin.com/in/priya-patel-demo',
      kaggle: 'https://kaggle.com/priyapatel',
      projects: [
        {
          name: 'LeafGuard Vision',
          description: 'On-device crop disease classifier running at 40 FPS on mobile browsers.',
          techStack: ['PyTorch', 'ONNX', 'React', 'TensorFlow.js'],
          github: 'https://github.com/priya-patel-demo/leafguard'
        }
      ],
      hackathonsAttended: [
        {
          name: 'TreeHacks 2026',
          position: 'Top 5 Finalist',
          project: 'MedScribe Live',
          date: daysFromNow(-60)
        }
      ]
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'advanced',
      communicationStyle: 'Async Notion + quick calls',
      availability: 'Flexible evenings & weekends',
      timezone: 'PST (UTC-8)'
    }
  },
  {
    username: 'marcus_chen',
    email: 'marcus.chen@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Marcus',
      lastName: 'Chen',
      bio: 'Product designer & frontend craftsman. I obsess over micro-interactions, pitch decks, and making hackathon judges say "Wait, you built this in 36 hours?"',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus&backgroundColor=f43f5e',
      location: 'Seattle, WA',
      university: 'University of Washington',
      yearOfStudy: 'Junior',
      major: 'Human-Computer Interaction',
      skills: ['Figma', 'React', 'Framer Motion', 'TailwindCSS', 'TypeScript', 'UI/UX', 'Storytelling'],
      interests: ['Design Systems', 'Spatial Computing', 'Creator Tools', 'EdTech'],
      experience: '2 design internships + Best Design winner x3',
      github: 'https://github.com/marcus-chen-demo',
      linkedin: 'https://linkedin.com/in/marcus-chen-demo',
      portfolio: 'https://marcuschen.design',
      achievements: [
        {
          title: 'Best UI/UX — DubHacks',
          description: 'Designed an interactive accessibility auditing workspace with live WCAG scoring.',
          date: daysFromNow(-90)
        }
      ],
      hackathonsAttended: [
        {
          name: 'DubHacks 2025',
          position: 'Best Design Award',
          project: 'AccessiFlow',
          date: daysFromNow(-90)
        }
      ]
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'intermediate',
      communicationStyle: 'Visual Loom updates & Figma comments',
      availability: 'Weekends & full hackathon sprints',
      timezone: 'PST (UTC-8)'
    }
  },
  {
    username: 'sofia_rodriguez',
    email: 'sofia.rodriguez@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Sofia',
      lastName: 'Rodriguez',
      bio: 'Smart contract developer & cryptography enthusiast. Building transparent public goods and zero-knowledge proofs.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sofia&backgroundColor=8b5cf6',
      location: 'Austin, TX',
      university: 'UT Austin',
      yearOfStudy: 'Senior',
      major: 'Computer Science',
      skills: ['Solidity', 'Rust', 'TypeScript', 'Hardhat', 'ZK-SNARKs', 'Next.js', 'GraphQL'],
      interests: ['Web3', 'DeFi', 'Privacy', 'Open Source'],
      experience: 'ETHGlobal finalist x2',
      github: 'https://github.com/sofia-rod-demo',
      linkedin: 'https://linkedin.com/in/sofia-rod-demo',
      devpost: 'https://devpost.com/sofia_rod',
      hackathonsAttended: [
        {
          name: 'ETHGlobal New York',
          position: 'Sponsor Track Winner',
          project: 'zkCredential',
          date: daysFromNow(-150)
        }
      ]
    },
    preferences: {
      teamSize: 3,
      experienceLevel: 'advanced',
      communicationStyle: 'Direct Discord sprints',
      availability: 'Evenings & weekends',
      timezone: 'CST (UTC-6)'
    }
  },
  {
    username: 'liam_oconnor',
    email: 'liam.oconnor@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Liam',
      lastName: "O'Connor",
      bio: 'Backend & DevOps engineer who loves Kubernetes, Go microservices, and keeping demo servers online at 3 AM when judges walk up.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Liam&backgroundColor=10b981',
      location: 'Dublin, Ireland',
      university: 'Trinity College Dublin',
      yearOfStudy: 'Senior',
      major: 'Software Engineering',
      skills: ['Go', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes', 'Redis', 'AWS', 'CI/CD'],
      interests: ['Cloud Infrastructure', 'DevTools', 'Cybersecurity', 'IoT'],
      experience: 'Site Reliability Intern, open-source contributor',
      github: 'https://github.com/liam-oc-demo',
      linkedin: 'https://linkedin.com/in/liam-oc-demo',
      codeforces: 'https://codeforces.com/profile/liam_oc'
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'intermediate',
      communicationStyle: 'Short Slack/Discord check-ins',
      availability: 'Weekends',
      timezone: 'GMT (UTC+0)'
    }
  },
  {
    username: 'ananya_iyer',
    email: 'ananya.iyer@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Ananya',
      lastName: 'Iyer',
      bio: 'Mobile developer (React Native & Flutter) focused on social-impact apps, voice UX, and offline-first experiences.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ananya&backgroundColor=fbbf24',
      location: 'Mumbai, India',
      university: 'BITS Pilani',
      yearOfStudy: 'Junior',
      major: 'Electronics & CS',
      skills: ['Flutter', 'React Native', 'Firebase', 'Dart', 'JavaScript', 'UI/UX'],
      interests: ['Social Impact', 'Accessibility', 'FinTech', 'HealthTech'],
      experience: 'Google Solution Challenge Top 100',
      github: 'https://github.com/ananya-iyer-demo',
      linkedin: 'https://linkedin.com/in/ananya-iyer-demo',
      hackathonsAttended: [
        {
          name: 'Google Solution Challenge',
          position: 'Top 100 Global',
          project: 'SignBridge',
          date: daysFromNow(-180)
        }
      ]
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'intermediate',
      communicationStyle: 'Friendly daily check-ins',
      availability: 'Evenings & weekends',
      timezone: 'IST (UTC+5:30)'
    }
  },
  {
    username: 'noah_kim',
    email: 'noah.kim@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: false,
    profile: {
      firstName: 'Noah',
      lastName: 'Kim',
      bio: 'Freshman builder eager to learn fast! Comfortable with HTML/CSS/JS, Python scripting, and pitching big ideas.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Noah&backgroundColor=3b82f6',
      location: 'Toronto, Canada',
      university: 'University of Waterloo',
      yearOfStudy: 'Freshman',
      major: 'Computer Science',
      skills: ['JavaScript', 'React', 'Python', 'HTML/CSS', 'Git', 'SQL'],
      interests: ['Gaming', 'AI', 'Productivity', 'EdTech'],
      experience: 'First-year hacker looking for a welcoming team',
      github: 'https://github.com/noah-kim-demo',
      hackerrank: 'https://hackerrank.com/noah_kim'
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'beginner',
      communicationStyle: 'Pair programming & voice chat',
      availability: 'Weekends',
      timezone: 'EST (UTC-5)'
    }
  },
  {
    username: 'elena_volkova',
    email: 'elena.volkova@hacksquad.dev',
    password: DEMO_PASSWORD,
    isVerified: true,
    profile: {
      firstName: 'Elena',
      lastName: 'Volkova',
      bio: 'Data visualization specialist and full-stack developer turning complex climate & urban datasets into compelling stories.',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Elena&backgroundColor=ec4899',
      location: 'Berlin, Germany',
      university: 'TU Berlin',
      yearOfStudy: 'Graduate',
      major: 'Computer Science & Visualization',
      skills: ['D3.js', 'React', 'TypeScript', 'Python', 'PostgreSQL', 'Mapbox', 'TailwindCSS'],
      interests: ['ClimateTech', 'Data Viz', 'CivicTech', 'Open Data'],
      experience: '4 hackathons, 2 sustainability track prizes',
      github: 'https://github.com/elena-v-demo',
      linkedin: 'https://linkedin.com/in/elena-v-demo',
      portfolio: 'https://elenavolkova.io'
    },
    preferences: {
      teamSize: 4,
      experienceLevel: 'advanced',
      communicationStyle: 'Structured milestones & async PRs',
      availability: 'Weekends & full sprints',
      timezone: 'CET (UTC+1)'
    }
  }
];

async function run() {
  await mongoose.connect(MONGO_URI);
  console.log(`✅ Connected to MongoDB: ${MONGO_URI}`);

  const seedEmails = seedUsersData.map((u) => u.email);
  const existingDemo = await User.findOne({ email: 'demo@hacksquad.dev' });

  if (existingDemo && !RESET) {
    console.log('ℹ️  Seed data already exists (demo@hacksquad.dev found).');
    console.log('    Run "node seed.js --reset" to wipe seed records and re-seed fresh.');
    await mongoose.disconnect();
    return;
  }

  if (RESET) {
    const oldUsers = await User.find({ email: { $in: seedEmails } }).select('_id');
    const oldUserIds = oldUsers.map((u) => u._id);
    const oldTeams = await Team.find({ leader: { $in: oldUserIds } }).select('_id');
    const oldTeamIds = oldTeams.map((t) => t._id);

    await Promise.all([
      Message.deleteMany({ $or: [{ team: { $in: oldTeamIds } }, { sender: { $in: oldUserIds } }] }),
      Notification.deleteMany({ $or: [{ recipient: { $in: oldUserIds } }, { sender: { $in: oldUserIds } }] }),
      Review.deleteMany({ $or: [{ reviewer: { $in: oldUserIds } }, { userBeingReviewed: { $in: oldUserIds } }] }),
      Team.deleteMany({ _id: { $in: oldTeamIds } }),
      User.deleteMany({ _id: { $in: oldUserIds } })
    ]);
    console.log('🧹 Cleared previous seed records.');
  }

  // Create users one by one so Mongoose pre-save password hashing runs
  const userByEmail = {};
  for (const userData of seedUsersData) {
    let user = await User.findOne({ email: userData.email });
    if (!user) {
      user = new User(userData);
      await user.save();
    }
    userByEmail[userData.email] = user;
  }

  const aarav = userByEmail['demo@hacksquad.dev'];
  const priya = userByEmail['priya.patel@hacksquad.dev'];
  const marcus = userByEmail['marcus.chen@hacksquad.dev'];
  const sofia = userByEmail['sofia.rodriguez@hacksquad.dev'];
  const liam = userByEmail['liam.oconnor@hacksquad.dev'];
  const ananya = userByEmail['ananya.iyer@hacksquad.dev'];
  const noah = userByEmail['noah.kim@hacksquad.dev'];
  const elena = userByEmail['elena.volkova@hacksquad.dev'];

  console.log(`👥 Seeded ${Object.keys(userByEmail).length} users.`);

  // Seed Teams
  const teamsData = [
    {
      name: 'NeuralForge',
      description: 'Building an autonomous code-review & incident-triage copilot for HackMIT 2026. Looking for a sharp DevOps/backend engineer and a creative pitch lead to ship a jaw-dropping live demo.',
      hackathon: {
        name: 'HackMIT 2026',
        date: daysFromNow(18),
        location: 'Cambridge, MA / Hybrid',
        website: 'https://hackmit.org',
        prize: '$25,000 + Cloud Credits'
      },
      leader: aarav._id,
      members: [
        { user: aarav._id, role: 'Leader / Full-Stack', joinedAt: hoursAgo(96) },
        { user: priya._id, role: 'ML Engineer', joinedAt: hoursAgo(72) }
      ],
      skillsNeeded: ['Docker', 'Kubernetes', 'Go', 'UI/UX', 'React'],
      rolesNeeded: ['DevOps Engineer', 'Product Designer'],
      maxMembers: 4,
      experienceLevel: 'advanced',
      status: 'recruiting',
      projectIdea: {
        title: 'SentinelAI — Autonomous On-Call Copilot',
        description: 'Connects directly to GitHub PRs, logs, and traces to diagnose production outages and open verified hotfix pull requests in under 60 seconds.',
        techStack: ['React', 'Node.js', 'FastAPI', 'LangChain', 'Docker'],
        features: [
          'Live log anomaly detection with root-cause timeline',
          'Automated reproduction test generation',
          'One-click rollback & PR fix draft'
        ]
      },
      requirements: {
        commitment: 'Full-time during hackathon weekend',
        timezone: 'Flexible (async + 2 sync calls/day)',
        communication: 'Team chat + Discord voice',
        meetingFrequency: 'Twice daily'
      },
      tags: ['ai-agents', 'devtools', 'cloud', 'high-intensity'],
      isPublic: true,
      applications: [
        {
          user: marcus._id,
          message: 'Hey Aarav! I would love to craft the dashboard UX and interactive demo pitch deck for SentinelAI. Won Best Design at DubHacks last fall!',
          status: 'pending',
          appliedAt: hoursAgo(6)
        },
        {
          user: liam._id,
          message: 'I can containerize the whole pipeline and wire up Prometheus trace ingestion so the live demo is rock solid.',
          status: 'pending',
          appliedAt: hoursAgo(3)
        }
      ]
    },
    {
      name: 'EcoPulse',
      description: 'Turning live satellite imagery and city sensor feeds into an interactive carbon-footprint map for neighborhoods. Chill, collaborative team focused on strong engineering and storytelling.',
      hackathon: {
        name: 'Google Solution Challenge 2026',
        date: daysFromNow(30),
        location: 'Online (Global)',
        website: 'https://developers.google.com/community/gdsc-solution-challenge',
        prize: '$12,000 + Google Mentorship'
      },
      leader: elena._id,
      members: [
        { user: elena._id, role: 'Leader / Data Viz', joinedAt: hoursAgo(120) },
        { user: aarav._id, role: 'Full-Stack Developer', joinedAt: hoursAgo(80) },
        { user: ananya._id, role: 'Mobile Engineer', joinedAt: hoursAgo(50) }
      ],
      skillsNeeded: ['Python', 'TensorFlow', 'UI/UX', 'Mapbox'],
      rolesNeeded: ['ML Specialist'],
      maxMembers: 4,
      experienceLevel: 'mixed',
      status: 'recruiting',
      projectIdea: {
        title: 'EcoPulse Hyperlocal Climate Map',
        description: 'Gives residents and municipal planners real-time air-quality forecasts, heat-island alerts, and actionable green-route suggestions.',
        techStack: ['React', 'D3.js', 'Mapbox', 'Flutter', 'MongoDB'],
        features: [
          'Interactive 3D neighborhood emission heatmap',
          'Citizen sensor photo verification',
          'Weekly sustainability challenge streaks'
        ]
      },
      requirements: {
        commitment: '10–15 hrs/week prep + weekend sprint',
        timezone: 'IST / CET friendly',
        communication: 'Async Notion + HackSquad Chat',
        meetingFrequency: 'Twice a week'
      },
      tags: ['climate-tech', 'social-impact', 'data-viz', 'mobile'],
      isPublic: true,
      applications: []
    },
    {
      name: 'zkVault Collective',
      description: 'Shipping a privacy-preserving campus credential wallet using zero-knowledge proofs. Need one frontend wizard to polish the wallet connect flow.',
      hackathon: {
        name: 'ETHGlobal Brussels',
        date: daysFromNow(25),
        location: 'Brussels, Belgium',
        website: 'https://ethglobal.com',
        prize: '$50,000 Pool'
      },
      leader: sofia._id,
      members: [
        { user: sofia._id, role: 'Leader / Smart Contracts', joinedAt: hoursAgo(140) },
        { user: liam._id, role: 'Backend & Security', joinedAt: hoursAgo(100) }
      ],
      skillsNeeded: ['React', 'TypeScript', 'Next.js', 'TailwindCSS'],
      rolesNeeded: ['Frontend Engineer'],
      maxMembers: 3,
      experienceLevel: 'advanced',
      status: 'recruiting',
      projectIdea: {
        title: 'zkPass — Private Student Perks',
        description: 'Prove you are an enrolled university student to unlock software discounts without leaking your email, transcript, or identity.',
        techStack: ['Solidity', 'Rust', 'ZK-SNARKs', 'Next.js'],
        features: [
          'Client-side ZK proof generation in <2s',
          'One-tap QR verification for merchants',
          'Zero personal data stored on-chain'
        ]
      },
      tags: ['web3', 'privacy', 'cryptography'],
      isPublic: true,
      applications: []
    },
    {
      name: 'PixelCraft Studio',
      description: 'A design-first squad building an AI storyboard-to-prototype tool for indie game makers and filmmakers. Beginner-friendly and big on creative energy!',
      hackathon: {
        name: 'CalHacks 12.0',
        date: daysFromNow(42),
        location: 'San Francisco, CA',
        website: 'https://calhacks.io',
        prize: '$15,000 + Hardware Prizes'
      },
      leader: marcus._id,
      members: [
        { user: marcus._id, role: 'Leader / Product Design', joinedAt: hoursAgo(110) }
      ],
      skillsNeeded: ['React', 'Python', 'FastAPI', 'Framer Motion', 'AI'],
      rolesNeeded: ['Full-Stack Dev', 'AI/ML Engineer', 'Backend Dev'],
      maxMembers: 4,
      experienceLevel: 'beginner',
      status: 'recruiting',
      projectIdea: {
        title: 'FrameSpark Storyboarder',
        description: 'Turn rough bullet-point scripts into cohesive visual storyboards, pacing timelines, and clickable scene animatics.',
        techStack: ['React', 'TailwindCSS', 'FastAPI', 'WebSockets'],
        features: [
          'Drag-and-drop scene sequencer',
          'Consistent character style locks',
          'Export directly to PDF deck or MP4'
        ]
      },
      tags: ['beginner-friendly', 'design', 'creative-ai'],
      isPublic: true,
      applications: []
    },
    {
      name: 'CareBridge Mobile',
      description: 'Offline-first medication reminder and caregiver sync app for elderly patients in low-connectivity regions.',
      hackathon: {
        name: 'TreeHacks 2026',
        date: daysFromNow(55),
        location: 'Stanford, CA',
        website: 'https://treehacks.com',
        prize: '$20,000 Health Track'
      },
      leader: ananya._id,
      members: [
        { user: ananya._id, role: 'Leader / Mobile Dev', joinedAt: hoursAgo(160) },
        { user: noah._id, role: 'Frontend / Pitch', joinedAt: hoursAgo(90) }
      ],
      skillsNeeded: ['Node.js', 'Firebase', 'UI/UX', 'Voice AI'],
      rolesNeeded: ['Backend Engineer', 'UI/UX Designer'],
      maxMembers: 4,
      experienceLevel: 'intermediate',
      status: 'recruiting',
      projectIdea: {
        title: 'CareBridge Voice Companion',
        description: 'Multilingual voice check-ins that automatically alert family caregivers if doses are missed or symptoms change.',
        techStack: ['Flutter', 'Node.js', 'Firebase', 'Twilio'],
        features: [
          'Works completely offline with local sync queue',
          'One-tap SOS with live GPS ping',
          'Simple high-contrast accessibility mode'
        ]
      },
      tags: ['healthtech', 'accessibility', 'mobile', 'social-impact'],
      isPublic: true,
      applications: []
    },
    {
      name: 'ByteBusters (Full Squad)',
      description: 'Veteran competitive-programming & systems team building a real-time distributed query visualizer for database courses.',
      hackathon: {
        name: 'Hack the North 2026',
        date: daysFromNow(65),
        location: 'Waterloo, Canada',
        website: 'https://hackthenorth.com',
        prize: '$18,000'
      },
      leader: liam._id,
      members: [
        { user: liam._id, role: 'Systems Architect', joinedAt: hoursAgo(200) },
        { user: priya._id, role: 'Data Engineer', joinedAt: hoursAgo(190) },
        { user: sofia._id, role: 'Core Engine', joinedAt: hoursAgo(180) },
        { user: elena._id, role: 'Visualization', joinedAt: hoursAgo(170) }
      ],
      skillsNeeded: ['Go', 'D3.js', 'Rust'],
      rolesNeeded: [],
      maxMembers: 4,
      experienceLevel: 'advanced',
      status: 'full',
      projectIdea: {
        title: 'QueryLens Interactive Profiler',
        description: 'Animates how SQL joins, indexes, and distributed shards execute step-by-step directly in the browser.',
        techStack: ['Go', 'WebAssembly', 'React', 'D3.js'],
        features: [
          'Step-through execution timeline',
          'Live index recommendation engine'
        ]
      },
      tags: ['devtools', 'education', 'systems'],
      isPublic: true,
      applications: []
    }
  ];

  const createdTeams = [];
  for (const t of teamsData) {
    const team = new Team(t);
    await team.save();
    createdTeams.push(team);
  }
  console.log(`🚀 Seeded ${createdTeams.length} teams.`);

  const [neuralForge, ecoPulse, zkVault] = createdTeams;

  // Seed Messages for teams the demo user is a member of
  const messagesData = [
    {
      team: neuralForge._id,
      sender: aarav._id,
      content: 'Welcome to NeuralForge! 🚀 I just pushed the initial architecture diagram for SentinelAI.',
      createdAt: hoursAgo(48)
    },
    {
      team: neuralForge._id,
      sender: priya._id,
      content: 'Awesome! I tested the log-clustering notebook on sample Kubernetes crash logs and we hit 92% root-cause accuracy already.',
      createdAt: hoursAgo(45)
    },
    {
      team: neuralForge._id,
      sender: aarav._id,
      content: 'Whoa that is fast! Marcus and Liam both just applied — let’s review their profiles and lock in our final 2 teammates.',
      createdAt: hoursAgo(2)
    },
    {
      team: ecoPulse._id,
      sender: elena._id,
      content: 'Hey team! Mapbox tiles and the open air-quality dataset are loaded into our staging DB.',
      createdAt: hoursAgo(30)
    },
    {
      team: ecoPulse._id,
      sender: ananya._id,
      content: 'Nice! I finished the Flutter check-in screen for citizens to upload sensor readings.',
      createdAt: hoursAgo(20)
    },
    {
      team: ecoPulse._id,
      sender: aarav._id,
      content: 'I’ll wire up the REST + Socket.IO endpoints tonight so the map updates live when new readings come in 🌍',
      createdAt: hoursAgo(5)
    }
  ];

  await Message.insertMany(messagesData);
  console.log(`💬 Seeded ${messagesData.length} team chat messages.`);

  // Seed Notifications for demo user & teammates
  const notificationsData = [
    {
      recipient: aarav._id,
      sender: liam._id,
      type: 'join_request',
      title: 'New Team Application',
      message: 'liam_oconnor wants to join your team "NeuralForge"',
      actionUrl: `/teams/${neuralForge._id}`,
      data: { teamId: neuralForge._id },
      isRead: false,
      createdAt: hoursAgo(3)
    },
    {
      recipient: aarav._id,
      sender: marcus._id,
      type: 'join_request',
      title: 'New Team Application',
      message: 'marcus_chen wants to join your team "NeuralForge"',
      actionUrl: `/teams/${neuralForge._id}`,
      data: { teamId: neuralForge._id },
      isRead: false,
      createdAt: hoursAgo(6)
    },
    {
      recipient: aarav._id,
      sender: priya._id,
      type: 'message',
      title: 'New Message in NeuralForge',
      message: 'Priya shared benchmark results (92% root-cause accuracy!) in team chat.',
      actionUrl: `/teams/${neuralForge._id}`,
      data: { teamId: neuralForge._id },
      isRead: false,
      createdAt: hoursAgo(12)
    },
    {
      recipient: aarav._id,
      sender: elena._id,
      type: 'team_update',
      title: 'Application Accepted!',
      message: 'Your application to join "EcoPulse" has been accepted',
      actionUrl: `/teams/${ecoPulse._id}`,
      data: { teamId: ecoPulse._id },
      isRead: true,
      createdAt: hoursAgo(80)
    },
    {
      recipient: aarav._id,
      type: 'hackathon_reminder',
      title: 'HackMIT 2026 Starts Soon',
      message: 'Only 18 days until HackMIT 2026! Finalize your NeuralForge squad and project plan.',
      actionUrl: `/teams/${neuralForge._id}`,
      isRead: true,
      createdAt: hoursAgo(24)
    },
    {
      recipient: sofia._id,
      sender: aarav._id,
      type: 'team_invite',
      title: 'Spotlight Team',
      message: 'Your team "zkVault Collective" is featured on the Explore page.',
      actionUrl: `/teams/${zkVault._id}`,
      isRead: false,
      createdAt: hoursAgo(10)
    }
  ];

  await Notification.insertMany(notificationsData);
  console.log(`🔔 Seeded ${notificationsData.length} notifications.`);

  // Seed Peer Reviews
  const reviewsData = [
    {
      userBeingReviewed: aarav._id,
      reviewer: priya._id,
      team: neuralForge._id,
      rating: 5,
      comment: 'Aarav moves unbelievably fast without cutting corners. Wired up our full backend and live Socket.IO feed on day one and helped debug the ML API integration.',
      strengths: ['Full-Stack Architecture', 'Communication', 'Execution Speed'],
      areasForImprovement: ['Remember to take sleep breaks!'],
      isPublic: true
    },
    {
      userBeingReviewed: aarav._id,
      reviewer: elena._id,
      team: ecoPulse._id,
      rating: 5,
      comment: 'Super reliable teammate with crisp product instincts. Always keeps the team unblocked and upbeat during crunch time.',
      strengths: ['Problem Solving', 'Leadership', 'React/Node.js'],
      areasForImprovement: [],
      isPublic: true
    },
    {
      userBeingReviewed: priya._id,
      reviewer: aarav._id,
      team: neuralForge._id,
      rating: 5,
      comment: 'Priya turned raw logs into a working ML pipeline in less than 6 hours. Incredible clarity when explaining model tradeoffs for our pitch.',
      strengths: ['Machine Learning', 'FastAPI', 'Research Depth'],
      areasForImprovement: [],
      isPublic: true
    },
    {
      userBeingReviewed: elena._id,
      reviewer: aarav._id,
      team: ecoPulse._id,
      rating: 5,
      comment: 'Elena’s data visualizations instantly made our climate map stand out. Amazing eye for clarity and detail.',
      strengths: ['D3.js', 'Storytelling', 'System Design'],
      areasForImprovement: [],
      isPublic: true
    },
    {
      userBeingReviewed: ananya._id,
      reviewer: elena._id,
      team: ecoPulse._id,
      rating: 4,
      comment: 'Thoughtful mobile developer who cares deeply about accessibility and offline UX.',
      strengths: ['Flutter', 'User Empathy', 'Consistency'],
      areasForImprovement: ['Could share progress updates a bit earlier'],
      isPublic: true
    }
  ];

  await Review.insertMany(reviewsData);
  console.log(`⭐ Seeded ${reviewsData.length} peer reviews.`);

  // Recompute average rating for all seeded users
  for (const user of Object.values(userByEmail)) {
    const agg = await Review.aggregate([
      { $match: { userBeingReviewed: user._id } },
      {
        $group: {
          _id: null,
          avg: { $avg: '$rating' },
          count: { $sum: 1 }
        }
      }
    ]);
    user.rating.average = agg.length ? parseFloat(agg[0].avg.toFixed(1)) : 0;
    user.rating.count = agg.length ? agg[0].count : 0;
    await user.save({ validateBeforeSave: false });
  }

  console.log('\n🎉 Database seeded successfully!');
  console.log('────────────────────────────────────────');
  console.log(' Demo Login Email    : demo@hacksquad.dev');
  console.log(' Demo Login Password : Password123!');
  console.log(' Other users share the same password.');
  console.log('────────────────────────────────────────\n');

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
