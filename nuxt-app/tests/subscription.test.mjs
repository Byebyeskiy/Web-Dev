import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { confirmCheckout, findPlan } from '../shared/subscription.ts'

test('known plan IDs resolve to the advertised prices', () => {
  assert.equal(findPlan('solo-annual')?.yearlyPrice, 1188)
  assert.equal(findPlan('team-annual')?.yearlyPrice, 2490)
})

test('a plan and explicit acknowledgement complete checkout', () => {
  assert.deepEqual(confirmCheckout('team-annual', true), {
    planId: 'team-annual',
    planName: 'Team',
    simulated: true
  })
})

test('missing, ambiguous or unknown plan IDs cannot complete checkout', () => {
  for (const input of [undefined, ['solo-annual'], 'unknown']) {
    assert.equal(confirmCheckout(input, true), null)
  }
})

test('false and truthy non-boolean acknowledgements are rejected', () => {
  assert.equal(confirmCheckout('solo-annual', false), null)
  assert.equal(confirmCheckout('solo-annual', 'true'), null)
})
