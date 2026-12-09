export const plans = [
  { id: 'team-annual', name: 'Team', monthlyPrice: 207.50, yearlyPrice: 2490, seats: 3 },
  { id: 'solo-annual', name: 'Solo', monthlyPrice: 99, yearlyPrice: 1188, seats: 1 }
] as const

export function findPlan(id: unknown) {
  return plans.find(plan => plan.id === id)
}

export function confirmCheckout(planId: unknown, acknowledged: unknown) {
  const plan = findPlan(planId)

  if (!plan || acknowledged !== true) {
    return null
  }

  return { planId: plan.id, planName: plan.name, simulated: true } as const
}
