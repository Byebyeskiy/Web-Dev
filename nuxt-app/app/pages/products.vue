<script setup lang="ts">
import { plans } from '#shared/subscription'

useSeoMeta({ title: 'Choose a plan' })
</script>

<template>
  <UContainer class="py-12">
    <h1 class="text-3xl font-bold text-highlighted">
      Choose a plan
    </h1>
    <p class="mt-2 text-muted">
      Sample prices for the checkout demo.
    </p>

    <div class="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
      <UCard
        v-for="plan in plans"
        :key="plan.id"
      >
        <template #header>
          <h2 class="text-xl font-semibold text-highlighted">
            {{ plan.name }}
          </h2>
        </template>

        <p><strong class="text-2xl text-highlighted">${{ plan.monthlyPrice.toFixed(2) }}</strong> / month</p>
        <p class="mt-1 text-sm text-muted">
          Billed annually at ${{ plan.yearlyPrice }}
        </p>
        <p class="mt-5">
          {{ plan.seats }} {{ plan.seats === 1 ? 'seat' : 'seats' }}
        </p>

        <template #footer>
          <UButton :to="{ path: '/checkout', query: { plan: plan.id } }">
            Choose {{ plan.name }}
          </UButton>
        </template>
      </UCard>
    </div>
  </UContainer>
</template>
