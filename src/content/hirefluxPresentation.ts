export const captureRevision = '8c7ba4588d466ad59753f21782f406013ac10cc9'
export type ProductImage = {
  wide: readonly [file: string, width: number, height: number]
  narrow: readonly [file: string, width: number, height: number]
  alt: string
  original?: string
}

export const productImages = {
  home: {
    wide: ['home.webp', 1142, 434],
    narrow: ['home-mobile.webp', 390, 289],
    alt: 'HireFlux Home. Northwind has an overdue check-back. Evergreen has a review suggestion and Atlas has a candidate-owned next step, both without a date.',
    original: 'home.png',
  },
  applications: {
    wide: ['applications.webp', 1148, 534],
    narrow: ['applications-narrow.webp', 566, 380],
    alt: 'Grouped Applications shows Northwind in Applied with a September 26 check-back.',
    original: 'applications.png',
  },
  detail: {
    wide: ['detail.webp', 1136, 725],
    narrow: ['detail-narrow.webp', 569, 397],
    alt: 'Northwind Robotics Platform Engineer record showing the check-back field.',
    original: 'detail.png',
  },
  activity: {
    wide: ['activity.webp', 1136, 230],
    narrow: ['activity-narrow.webp', 611, 228],
    alt: 'Activity shows when Northwind was recorded and its check-back date was set.',
  },
  analytics: {
    wide: ['analytics.webp', 1141, 351],
    narrow: ['analytics-narrow.webp', 631, 330],
    alt: 'Analytics marks the search history as a limited sample.',
    original: 'analytics.png',
  },
} satisfies Record<string, ProductImage>

export const caseChapters = [
  { id: 'workflow', label: 'The Product', number: '01' },
  { id: 'engineering', label: 'Engineering Correctness', number: '02' },
  { id: 'identity', label: 'Identity and Trust', number: '03' },
  { id: 'production', label: 'Into Production', number: '04' },
  { id: 'operations', label: 'Operating HireFlux', number: '05' },
  { id: 'sources', label: 'Engineering Notebook' },
] as const

export const fragmentAliases = {
  product: 'workflow-heading',
  'state-correctness': 'engineering-heading',
  proof: 'verification-heading',
} as const
