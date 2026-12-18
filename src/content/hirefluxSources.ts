import { hireFlux } from './projects'
import { captureRevision } from './hirefluxPresentation'

export const revisions = {
  home: '533cee182dc1a20ef7edb45db5d2c0ee21635dfd',
  october: '0ef61b75e60def13db78bde17cbbb70d36981b08',
  repair: '41feab0fba7f83f1c404918fc246cc0ecf2c6ef7',
  release: 'e902895a46e966e43471a3028d0e068b1bc7ae53',
  implementation: captureRevision,
  acceptance: 'e05b320dddcf155ebabab6c379ded362ae8a20ff',
} as const

export const source = (path: string, revision: keyof typeof revisions = 'implementation') =>
  `${hireFlux.repository}/blob/${revisions[revision]}/${path}`

export const record = (path: `commit/${string}` | `pull/${number}` | `actions/runs/${number}`) =>
  `${hireFlux.repository}/${path}`
