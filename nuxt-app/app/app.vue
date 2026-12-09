<script setup lang="ts">
useHead({ htmlAttrs: { lang: 'en' } })

useSeoMeta({
  titleTemplate: '%s · Web-Dev',
  title: 'Subscription Checkout Demo',
  description: 'Compare sample plans and try a simulated checkout.'
})
</script>

<template>
  <UApp>
    <UHeader>
      <template #title>
        Web-Dev
      </template>

      <template #right>
        <UButton
          to="/products"
          color="neutral"
          variant="ghost"
        >
          Plans
        </UButton>
        <UColorModeButton />
        <UButton
          to="https://github.com/Byebyeskiy/Web-Dev"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub repository"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>
  </UApp>
</template>
