<script setup lang="ts">
import type { Ref } from 'vue'
import type { Category, LocalizedText, Project } from '../types/project'
import { inject } from 'vue'
import { RouterLink } from 'vue-router'
import { hostFrom } from '../composables/useProjectsData'

defineProps<{
  project: Project
  category?: Category
}>()

const locale = inject<Ref<'zh' | 'en'>>('locale')
const t = inject<(_zh: string, _en: string) => string>('t')!

function getText(obj: LocalizedText) {
  return locale?.value === 'zh' ? obj.zh : obj.en
}
</script>

<template>
  <article class="group relative flex flex-col card card-interactive p-5">
    <div class="flex items-start justify-between gap-3 mb-2">
      <h4 class="text-[15px] font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        <RouterLink
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="after:absolute after:inset-0 focus:outline-none"
        >
          {{ getText(project.name) }}
        </RouterLink>
      </h4>
      <span v-if="category" class="shrink-0 text-xs font-mono text-gray-400 dark:text-gray-600 pt-0.5">
        {{ getText(category.name) }}
      </span>
    </div>

    <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
      {{ getText(project.description) }}
    </p>

    <div class="flex flex-wrap items-center gap-x-2 gap-y-1.5">
      <span
        v-for="tag in project.tags.slice(0, 4)"
        :key="tag"
        class="text-xs text-gray-500 dark:text-gray-500"
      >
        <span class="text-gray-300 dark:text-gray-700 mr-0.5">#</span>{{ tag }}
      </span>
      <a
        :href="project.repository"
        target="_blank"
        rel="noopener noreferrer"
        :title="t(`直达源码仓库 (${hostFrom(project.repository)})`, `Open repository (${hostFrom(project.repository)})`)"
        :aria-label="t(`直达 ${getText(project.name)} 源码仓库`, `Open ${getText(project.name)} repository`)"
        class="relative z-10 ml-auto inline-flex items-center gap-1 text-xs text-gray-400 dark:text-gray-600 hover:text-blue-600 dark:hover:text-blue-400 font-mono transition-colors"
      >
        {{ hostFrom(project.repository) }}
        <svg class="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </a>
    </div>
  </article>
</template>
