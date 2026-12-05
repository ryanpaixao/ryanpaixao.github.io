<script setup lang="ts">
import AppLink from '@/components/AppLink.vue'

const email = 'dev@ryanpaixao.com'
const linkedInUrl = 'https://www.linkedin.com/in/ryanpaixao/'
</script>

<template>
  <div class="bg-(--dark-bg) text-(--text-light) min-h-screen">
    <article class="max-w-2xl mx-auto px-6 py-12 md:py-16">
      <!-- Header -->
      <header class="mb-12 border-b border-(--border-color) pb-12">
        <h1 class="text-4xl font-medium mb-4 md:text-3xl">About</h1>
        <p class="text-base text-(--text-muted) leading-relaxed max-w-xl">
          I'm Ryan, a <span class="text-(--warm-accent)">QA and frontend engineer</span> working
          remotely. I find what's broken, fix it, and make the whole thing run better.
        </p>
      </header>

      <!-- Story -->
      <div class="space-y-6 text-base text-(--text-muted) leading-relaxed mb-12">
        <p>
          I've done this in every job I've had. In a steel warehouse, I modified an automatic saw to
          cut three pieces at a time instead of one, and every cut stayed within tolerance. In
          restaurant kitchens, I pointed out which ingredients could be prepped ahead, which sped up
          the line. On data entry jobs, I wrote Excel scripts to handle the repetitive work. For
          friends and family, I've written bash scripts that rename and convert hundreds of files in
          one go.
        </p>

        <p>
          In software, I do the same through
          <span class="text-(--cool-accent)">QA and test automation</span>. I spent over 7 years in
          frontend development, mostly React. I worked at Newfold Digital and was the sole frontend
          developer at BelugaCDN. In those roles I reviewed pull requests, fixed bugs customers
          reported, and wrote Jest and Cypress tests. These days I build in Vue and TypeScript and
          test with Playwright.
        </p>

        <p>
          I think in systems. I like taking things apart to see how they work, and I can usually
          find my way around an unfamiliar codebase without a guide. I notice what others miss and
          can often tell where something will break before it does.
        </p>
      </div>

      <!-- Details -->
      <dl class="space-y-8 border-t border-(--border-color) pt-12">
        <div>
          <dt class="text-xs font-medium text-(--text-muted) uppercase tracking-widest mb-2">
            What I'm looking for
          </dt>
          <dd class="text-base leading-relaxed">
            A remote QA, test automation or frontend role on a team with a clear backlog and regular
            code review.
          </dd>
        </div>

        <div>
          <dt class="text-xs font-medium text-(--text-muted) uppercase tracking-widest mb-2">
            Off the clock
          </dt>
          <dd class="text-base leading-relaxed">
            Strategy board games like Catan, Carcassonne and Risk, plus fantasy and sci-fi books,
            films and series.
          </dd>
        </div>

        <div>
          <dt class="text-xs font-medium text-(--text-muted) uppercase tracking-widest mb-2">
            Get in touch
          </dt>
          <dd class="text-base leading-relaxed flex flex-wrap gap-x-4 gap-y-2">
            <AppLink
              :to="`mailto:${email}`"
              class="text-(--cool-accent) underline underline-offset-4 hover:text-(--warm-accent)"
            >
              {{ email }}
            </AppLink>
            <AppLink
              :to="linkedInUrl"
              class="text-(--cool-accent) underline underline-offset-4 hover:text-(--warm-accent)"
            >
              LinkedIn
            </AppLink>
          </dd>
        </div>
      </dl>
    </article>
  </div>
</template>
