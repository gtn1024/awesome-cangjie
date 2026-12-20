<script setup lang="ts">
import type { Ref } from 'vue'
import type { LocalizedText, Project } from '../types/project'
import { computed, inject, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import PackageRegistrySection from '../components/PackageRegistrySection.vue'
import PackageTabs from '../components/PackageTabs.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { hostFrom, packageNames, useProjectsData } from '../composables/useProjectsData'

const route = useRoute()
const router = useRouter()
const locale = inject<Ref<'zh' | 'en'>>('locale')
const t = inject<(_zh: string, _en: string) => string>('t')!

const { data, loaded, loading } = useProjectsData()

function getText(obj: LocalizedText | string) {
  if (typeof obj === 'string')
    return obj
  return locale?.value === 'zh' ? obj.zh : obj.en
}

const projectId = computed(() => String(route.params.id || ''))

const project = computed<Project | undefined>(() => {
  return data.value.projects.find(p => p.id === projectId.value)
})

const category = computed(() => {
  if (!project.value)
    return undefined
  return data.value.categories.find(c => c.id === project.value!.category)
})

const isOfficial = computed(() => {
  return project.value?.tags.includes('official') ?? false
})

const packages = computed(() => packageNames(project.value?.package))
const activePackage = computed({
  get() {
    const pkg = route.query.pkg
    return typeof pkg === 'string' && packages.value.includes(pkg) ? pkg : packages.value[0] ?? ''
  },
  set(name: string) {
    const pkg = name === packages.value[0] ? undefined : name
    void router.replace({ query: { ...route.query, pkg }, hash: route.hash })
  },
})
const encodedPackage = computed(() => encodeURIComponent(activePackage.value))

const relatedProjects = computed(() => {
  const current = project.value
  if (!current)
    return []

  const currentTags = new Set(current.tags)
  return data.value.projects
    .filter(p => p.id !== current.id)
    .map((candidate) => {
      let score = candidate.category === current.category ? 10 : 0
      for (const tag of candidate.tags) {
        if (currentTags.has(tag))
          score += 1
      }
      return { project: candidate, score }
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => item.project)
})

watchEffect(() => {
  const metaDesc = document.querySelector('meta[name="description"]')
  if (project.value) {
    const name = getText(project.value.name)
    const desc = getText(project.value.description)
    document.title = `${name} - Awesome Cangjie`
    if (metaDesc) {
      metaDesc.setAttribute('content', desc)
    }
  }
  else if (loaded.value) {
    document.title = t('未找到项目 - Awesome Cangjie', 'Project Not Found - Awesome Cangjie')
  }
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <!-- Loading state -->
    <div v-if="loading && !loaded" class="space-y-6">
      <div class="h-4 w-40 rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
      <div class="space-y-3">
        <div class="h-8 w-64 rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
        <div class="h-4 w-full max-w-xl rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
        <div class="h-4 w-2/3 max-w-md rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
      </div>
    </div>

    <!-- Not found state -->
    <div v-else-if="loaded && !project" class="card p-8 sm:p-12 text-center">
      <h1 class="text-xl font-semibold text-gray-900 dark:text-gray-100">
        {{ t('未找到该项目', 'Project not found') }}
      </h1>
      <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
        {{ t('该项目可能已被移除，或链接中的 ID 不正确。', 'This project may have been removed or the ID in the URL is invalid.') }}
      </p>
      <div class="mt-6">
        <RouterLink to="/" class="btn-primary">
          {{ t('返回全部项目', 'Back to all projects') }}
        </RouterLink>
      </div>
    </div>

    <!-- Project detail -->
    <div v-else-if="project" class="space-y-10">
      <!-- Breadcrumb -->
      <nav class="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400" aria-label="Breadcrumb">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>{{ t('全部项目', 'All projects') }}</span>
        </RouterLink>
        <template v-if="category">
          <span class="text-gray-300 dark:text-gray-700" aria-hidden="true">/</span>
          <RouterLink
            :to="{ name: 'home', query: { category: category.id } }"
            class="hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            {{ getText(category.name) }}
          </RouterLink>
        </template>
      </nav>

      <!-- Header -->
      <header class="space-y-5">
        <div class="flex flex-wrap items-center gap-2.5">
          <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            {{ getText(project.name) }}
          </h1>
          <span
            v-if="isOfficial"
            class="px-2 py-0.5 rounded border border-blue-200 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-950/30 text-xs font-mono text-blue-700 dark:text-blue-300"
          >
            Official
          </span>
          <span
            v-if="packages.length === 1"
            class="px-2 py-0.5 rounded border border-gray-200 dark:border-dark-border text-xs font-mono text-gray-600 dark:text-gray-400"
            :title="t('中心仓包名', 'Central registry package name')"
          >
            pkg:{{ activePackage }}
          </span>
        </div>

        <p class="text-base leading-relaxed text-gray-600 dark:text-gray-300">
          {{ getText(project.description) }}
        </p>

        <!-- Action buttons -->
        <div class="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            :href="project.repository"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary gap-1.5"
          >
            <span>{{ t('访问源码仓库', 'View Repository') }}</span>
            <span class="text-xs font-mono text-blue-100">({{ hostFrom(project.repository) }})</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <template v-if="activePackage">
            <a
              :href="`https://pkg.cangjie-lang.cn/package/${encodedPackage}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-gray-200 dark:border-dark-border text-sm text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-dark-elevated hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <span>{{ t('中心仓页面', 'Central Registry') }}</span>
              <svg class="w-3.5 h-3.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>

            <a
              :href="`https://badge.awesomecangjie.com/package/${encodedPackage}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-gray-200 dark:border-dark-border text-sm text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-dark-elevated hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <span>{{ t('徽章生成器', 'Badge Generator') }}</span>
              <svg class="w-3.5 h-3.5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </template>
        </div>

        <!-- Tags -->
        <div v-if="project.tags.length > 0" class="flex flex-wrap items-center gap-2 pt-1">
          <RouterLink
            v-for="tag in project.tags"
            :key="tag"
            :to="{ name: 'home', query: { q: tag } }"
            class="px-2.5 py-1 rounded-md border border-gray-200 dark:border-dark-border text-xs font-mono text-gray-600 dark:text-gray-400 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span class="text-gray-300 dark:text-gray-600 mr-0.5">#</span>{{ tag }}
          </RouterLink>
        </div>
      </header>

      <!-- Package & Badges Section -->
      <div v-if="activePackage" class="space-y-3">
        <PackageTabs
          v-if="packages.length > 1"
          v-model="activePackage"
          :packages="packages"
        />
        <PackageRegistrySection
          id="package-panel"
          :role="packages.length > 1 ? 'tabpanel' : undefined"
          :aria-labelledby="packages.length > 1 ? `pkg-tab-${packages.indexOf(activePackage)}` : undefined"
          :package-name="activePackage"
        />
      </div>

      <!-- Related Projects -->
      <section v-if="relatedProjects.length > 0" class="pt-4 border-t border-gray-200 dark:border-dark-border">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {{ t('相关项目', 'Related projects') }}
          </h2>
          <RouterLink
            v-if="category"
            :to="{ name: 'home', query: { category: category.id } }"
            class="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {{ t('查看更多', 'View category') }} →
          </RouterLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ProjectCard
            v-for="item in relatedProjects"
            :key="item.id"
            :project="item"
            :category="data.categories.find(c => c.id === item.category)"
          />
        </div>
      </section>
    </div>
  </div>
</template>
