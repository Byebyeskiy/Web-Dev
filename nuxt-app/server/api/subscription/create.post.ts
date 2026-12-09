import { confirmCheckout } from '#shared/subscription'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ planId?: unknown, acknowledged?: unknown }>(event)
  const receipt = confirmCheckout(body?.planId, body?.acknowledged)

  if (!receipt) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Select a demo plan and confirm the simulation.'
    })
  }

  return receipt
})
