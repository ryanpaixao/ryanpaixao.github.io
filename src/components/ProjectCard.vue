<script setup lang="ts">
import AppLink from '@/components/AppLink.vue'
import type { Project } from '@/types/project'

interface Props {
  projectInfo: Project
}

const props = defineProps<Props>()
const { repoUrl, slug, summary, tags, title } = props.projectInfo
</script>

<template>
  <AppLink :to="`/projects/${slug}`">
    <div class="project-card">
      <div class="flex justify-between items-start mb-3">
        <div>
          <h3 class="text-base font-medium text-(--text-light) mb-1">
            {{ title }}
          </h3>
          <div class="flex flex-row" v-if="tags && tags.length">
            <p class="text-xs text-(--text-muted) mr-2" v-for="tag of tags" :key="tag">
              {{ tag }}
            </p>
          </div>
        </div>
        <div class="w-2.5 h-2.5 bg-(--cool-accent) rounded-sm shrink-0 mt-1"></div>
      </div>
      <p class="text-sm text-(--text-muted) leading-relaxed">
        {{ summary }}
      </p>
      <AppLink class="hover:bg-(--warm-accent) hover:text-(--text-light) text-(--text-muted) mt-3" :to="repoUrl"> View
        repository
      </AppLink>
    </div>
  </AppLink>
  <!-- <article>
    <h2>
      <AppLink :to="`/projects/${slug}`">
        {{ title }}
      </AppLink>
    </h2>
    <h3>{{ summary }}</h3>
    <hr />
    <p>Problem: {{ problem }}</p>
    <hr />
    <p>Approach: {{ approach }}</p>
    <hr />
    <p>Retrospective: {{ retrospective }}</p>
    <hr />
    <p>Date: {{ date }}</p>
    <AppLink class="bg-sky-500 hover:bg-sky-700" :to="repoUrl"> View repository </AppLink>
  </article> -->
</template>
