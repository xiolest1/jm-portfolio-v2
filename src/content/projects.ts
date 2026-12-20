export const hireFlux = {
  id: 'project-hireflux',
  title: 'HireFlux',
  type: 'Personal project',
  status: 'Hosted on AWS',
  summary:
    'HireFlux tracks job applications and interviews. It keeps scheduled follow-ups separate from suggestions to review an application.',
  image: {
    wide: ['home.webp', 1142, 434],
    narrow: ['home-mobile.webp', 390, 289],
  } as const,
  stack: ['React', 'TypeScript', 'FastAPI', 'DynamoDB', 'AWS CDK'],
  signals: [
    'Conditional writes keep a stale edit from overwriting a newer follow-up.',
    'The server uses verified identity to keep demo and personal workspaces separate.',
    'A missing AWS permission blocked demo creation. The fix allowed a specific counter update within the transaction.',
  ],
  repository: 'https://github.com/xiolest1/HireFlux',
  demo: 'https://main.d2hpzyxyrru919.amplifyapp.com',
  caseStudy: '/hireflux',
}

export const libraryProject = {
  id: 'project-library',
  title: 'Library Web Application',
  type: 'Team project',
  summary:
    'Search for books, save favorites, and organize personal reading lists, with accounts and different access for readers and library staff.',
  contribution:
    'Backend APIs, PostgreSQL and SQLAlchemy data work, session authentication and roles, and Docker setup.',
  stack: ['Flask', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
  repository: 'https://github.com/xiolest1/library-app',
}

export const rcProject = {
  id: 'project-rcdetection',
  title: 'Autonomous RC Vehicle',
  type: 'Team project',
  summary:
    'A camera-guided RC vehicle designed to find a known visual target and steer toward it. The software estimates target position and distance, then sends movement commands to an Arduino.',
  contribution:
    'Camera calibration, feature matching and positional analysis, with Arduino serial control.',
  stack: ['Python', 'OpenCV', 'NumPy', 'PySerial', 'Arduino'],
  image: '/projects/rc-detection.jpg',
  imageAlt: 'RC vehicle used in the computer-vision and control project.',
  repository: 'https://github.com/xiolest1/RCDetection',
}
