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
  <article class="project-card relative">
    <div class="flex justify-between items-start mb-3">
      <div>
        <h3 class="text-base font-medium text-(--text-light) mb-1">
          <AppLink class="card-link" :to="`/projects/${slug}`">{{ title }}</AppLink>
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
    <AppLink class="view-repository-link" :to="repoUrl">View repository</AppLink>
  </article>
</template>

<style scoped>
/* Stretch the title link's click area over the whole card */
.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.view-repository-link {
  /* Sit above the stretched card link so it stays clickable */
  position: relative;
  z-index: 1;
  color: var(--text-muted);
  display: inline-block;
  margin-top: 12px;
  font-size: var(--text-base);

  &:hover {
    background-color: var(--warm-accent);
    color: var(--text-light);
  }
}
</style>
