<script setup lang="ts">
import { confirmCheckout, findPlan } from '#shared/subscription'

useSeoMeta({ title: 'Checkout' })

const route = useRoute()
const plan = computed(() => findPlan(route.query.plan))
const acknowledged = ref(false)
const receipt = shallowRef<ReturnType<typeof confirmCheckout>>(null)

watch(() => route.query.plan, () => {
  acknowledged.value = false
  receipt.value = null
})

function submitCheckout() {
  receipt.value = confirmCheckout(plan.value?.id, acknowledged.value)
}
</script>

<template>
  <UContainer class="max-w-xl py-12">
    <UButton
      to="/products"
      variant="link"
      icon="i-lucide-arrow-left"
      class="mb-5 px-0"
    >
      Back to plans
    </UButton>
    <h1 class="text-3xl font-bold text-highlighted">
      Simulated checkout
    </h1>

    <ClientOnly>
      <UCard
        v-if="plan"
        class="mt-6"
      >
        <template #header>
          <h2 class="text-xl font-semibold text-highlighted">
            {{ plan.name }} plan
          </h2>
          <p class="mt-1 text-muted">
            ${{ plan.yearlyPrice }} per year in this example
          </p>
        </template>

        <p
          v-if="receipt"
          role="status"
        >
          Demo checkout complete for the {{ receipt.planName }} plan.
        </p>
        <form
          v-else
          class="space-y-5"
          @submit.prevent="submitCheckout"
        >
          <UCheckbox
            v-model="acknowledged"
            label="I understand this is a simulation."
          />
          <UButton
            type="submit"
            :disabled="!acknowledged"
          >
            Confirm demo checkout
          </UButton>
        </form>
      </UCard>
      <p
        v-else
        class="mt-6 text-muted"
      >
        Choose a plan to try the checkout.
      </p>
    </ClientOnly>
  </UContainer>
</template>
