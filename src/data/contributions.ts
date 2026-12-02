export interface Contribution {
  id: string
  index: string
  title: string
  repoLabel: string
  repoUrl: string
  prLabel: string
  prUrl: string
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    id: 'sorotrail-auth',
    index: '01',
    title: 'SoroTrail API Key Authentication',
    repoLabel: 'sorotrail/SoroTrail',
    repoUrl: 'https://github.com/sorotrail/SoroTrail',
    prLabel: 'PR #934',
    prUrl: 'https://github.com/sorotrail/SoroTrail/pull/934',
  },
  {
    id: 'remitwise-auth',
    index: '02',
    title: 'Remitwise Contracts Authentication Inventory',
    repoLabel: 'Remitwise-Org/Remitwise-Contracts',
    repoUrl: 'https://github.com/Remitwise-Org/Remitwise-Contracts',
    prLabel: 'PR #974',
    prUrl: 'https://github.com/Remitwise-Org/Remitwise-Contracts/pull/974',
  },
  {
    id: 'liquifact-idempotency',
    index: '03',
    title: 'Liquifact Backend Idempotency Safeguards',
    repoLabel: 'Liquifact/Liquifact-backend',
    repoUrl: 'https://github.com/Liquifact/Liquifact-backend',
    prLabel: 'PR #541',
    prUrl: 'https://github.com/Liquifact/Liquifact-backend/pull/541',
  },
  {
    id: 'sorobeacon-deletion',
    index: '04',
    title: 'SoroBeacon Safer Channel Deletion',
    repoLabel: 'sorotrail/SoroBeacon',
    repoUrl: 'https://github.com/sorotrail/SoroBeacon',
    prLabel: 'PR #376',
    prUrl: 'https://github.com/sorotrail/SoroBeacon/pull/376',
  },
]
