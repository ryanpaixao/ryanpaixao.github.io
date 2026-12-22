<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { findBySlug, getNextProject } from '@/data/projects'
import { projects } from '@/data/projects'

const props = defineProps<{ slug: string }>()

const project = computed(() => findBySlug(projects, props.slug))
const nextProject = computed(() => getNextProject(projects, props.slug))

watchEffect(() => {
  document.title = project.value
    ? `${project.value.title} · Ryan Gregg Paixao`
    : 'Project not found · Ryan Gregg Paixao'
})
</script>

<template>
  <main class="mx-auto max-w-3xl px-6 py-16 text-neutral-200">
    <RouterLink to="/projects" data-test="back-link" class="text-sm text-(--color-accent-cool) hover:underline">
      ← All projects
    </RouterLink>

    <!-- Not found -->
    <div v-if="!project" data-test="not-found" class="mt-12">
      <h1 class="text-3xl font-semibold">Project not found</h1>
      <p class="mt-4 text-neutral-400">
        There's no project at "{{ slug }}".
      </p>
    </div>

    <article v-else class="mt-10">
      <!-- Hero -->
      <header>
        <h1 class="text-4xl font-semibold tracking-tight md:text-5xl">{{ project.title }}</h1>
        <p data-test="tagline" class="mt-4 text-lg text-neutral-400">{{ project.tagline }}</p>

        <ul class="mt-6 flex flex-wrap gap-2">
          <li v-for="tag in project.tags" :key="tag"
            class="rounded-full bg-[#1a1a1a] px-3 py-1 text-xs text-neutral-300">
            {{ tag }}
          </li>
        </ul>

        <div class="mt-6 flex gap-4">
          <a :href="project.repoUrl" target="_blank" rel="noopener noreferrer" data-test="repo-link"
            class="text-(--color-accent-warm) hover:underline">
            View code ↗
          </a>
          <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" ref="noopener noreferrer"
            data-test="live-link" class="text-(--color-accent-warm) hover:underline">
            Live demo ↗
          </a>
        </div>

        <img v-if="project.image" :src="project.image.src" :alt="project.image.alt" class="mt-10 w-full rounded-lg" />
      </header>

      <!-- Case study -->
      <section aria-labelledby="problem-heading" class="mt-16">
        <h2 id="problem-heading" class="text-2xl font-semibold">Problem</h2>
        <p data-test="problem" class="mt-4 leading-relaxed">{{ project.problem }}</p>
      </section>

      <section aria-labelledby="approach-heading" class="mt-12">
        <h2 id="approach-heading" class="text-2xl font-semibold">Approach</h2>
        <ul data-test="approach" class="mt-4 list-disc space-y-2 pl-5">
          <li v-for="point in project.approach" :key="point">{{ point }}</li>
        </ul>
      </section>

      <section aria-labelledby="stack-heading" class="mt-12">
        <h2 id="stack-heading" class="text-2xl font-semibold">Stack</h2>
        <ul data-test="stack" class="mt-4 space-y-2">
          <li v-for="item in project.stack" :key="item.name">
            <span class="font-medium">{{ item.name }}</span>
            <span v-if="item.reason" class="text-neutral-400"> — {{ item.reason }}</span>
          </li>
        </ul>
      </section>

      <section aria-labelledby="retro-heading" class="mt-12">
        <h2 id="retro-heading" class="text-2xl font-semibold">What I'd do differently</h2>
        <ul data-test="retrospective" class="mt-4 list-disc space-y-2 pl-5">
          <li v-for="point in project.retrospective" :key="point">
            {{ point }}
          </li>
        </ul>
      </section>

      <!-- Footer nav -->
      <nav v-if="nextProject" aria-label="Next project" class="mt-20 border-t border-neutral-800 pt-8">
        <RouterLink :to="`/projects/${nextProject.slug}`" data-test="next-project" class="group block">
          <span class="text-sm text-neutral-500">Next project</span>
          <span class="mt-1 block text-xl group-hover:text-(--color-accent-warm)">
            {{ nextProject.title }} →
          </span>
        </RouterLink>
      </nav>
    </article>
  </main>
</template>
