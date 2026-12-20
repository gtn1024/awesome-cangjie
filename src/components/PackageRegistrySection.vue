<script setup lang="ts">
import type { BadgeMetric, PackageMetadata } from '../types/project'
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{
  packageName: string
}>()

const t = inject<(_zh: string, _en: string) => string>('t')!

const BADGE_ORIGIN = 'https://badge.awesomecangjie.com'
const PKG_SITE = 'https://pkg.cangjie-lang.cn/package/'
const METRICS: BadgeMetric[] = ['version', 'cangjie', 'license', 'downloads', 'size']
const SNIPPET_FORMATS = ['markdown', 'html', 'url'] as const
type SnippetFormat = typeof SNIPPET_FORMATS[number]

const metadata = ref<PackageMetadata | null>(null)
const loading = ref(false)
const fetchError = ref(false)

const activeMetric = ref<BadgeMetric>('version')
const activeFormat = ref<SnippetFormat>('markdown')
const copied = ref(false)
const badgeLoadError = ref(false)

let abortController: AbortController | null = null
let copyTimer: ReturnType<typeof setTimeout> | null = null

const encodedName = computed(() => encodeURIComponent(props.packageName))
const pkgSiteUrl = computed(() => `${PKG_SITE}${encodedName.value}`)
const badgePageUrl = computed(() => `${BADGE_ORIGIN}/package/${encodedName.value}`)
const badgeUrl = computed(() => `${BADGE_ORIGIN}/badge/${encodedName.value}/${activeMetric.value}`)

const currentSnippet = computed(() => {
  const alt = `${props.packageName} ${activeMetric.value}`
  if (activeFormat.value === 'markdown') {
    return `[![${alt}](${badgeUrl.value})](${pkgSiteUrl.value})`
  }
  if (activeFormat.value === 'html') {
    return `<a href="${pkgSiteUrl.value}"><img src="${badgeUrl.value}" alt="${alt} badge"></a>`
  }
  return badgeUrl.value
})

function formatDate(timestamp: number | null): string {
  if (!timestamp)
    return '—'
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime()))
    return '—'
  return date.toISOString().slice(0, 10)
}

function formatNumber(n: number | null): string {
  if (n == null)
    return '—'
  return n.toLocaleString('en-US')
}

async function fetchMetadata(pkgName: string) {
  if (abortController) {
    abortController.abort()
  }
  abortController = new AbortController()
  const { signal } = abortController

  loading.value = true
  fetchError.value = false
  metadata.value = null

  try {
    const res = await fetch(`${BADGE_ORIGIN}/api/package/${encodeURIComponent(pkgName)}`, { signal })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const result = await res.json()
    if (!signal.aborted)
      metadata.value = result
  }
  catch (err) {
    if (signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      return
    }
    fetchError.value = true
  }
  finally {
    if (!signal.aborted) {
      loading.value = false
    }
  }
}

watch(
  () => props.packageName,
  (newName) => {
    badgeLoadError.value = false
    copied.value = false
    if (newName) {
      void fetchMetadata(newName)
    }
  },
  { immediate: true },
)

watch(activeMetric, () => {
  badgeLoadError.value = false
})

async function copySnippet() {
  try {
    await navigator.clipboard.writeText(currentSnippet.value)
    copied.value = true
    if (copyTimer)
      clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1500)
  }
  catch {
    copied.value = false
  }
}

onBeforeUnmount(() => {
  if (abortController)
    abortController.abort()
  if (copyTimer)
    clearTimeout(copyTimer)
})
</script>

<template>
  <section class="space-y-4">
    <!-- Part A: Central Registry Metadata -->
    <div class="card p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-200 dark:border-dark-border">
        <div class="flex flex-wrap min-w-0 items-center gap-2.5">
          <h2 class="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {{ t('中心仓信息', 'Central Registry') }}
          </h2>
          <span class="break-all px-2 py-0.5 rounded border border-gray-200 dark:border-dark-border text-xs font-mono text-gray-600 dark:text-gray-400">
            {{ packageName }}
          </span>
        </div>
        <a
          :href="pkgSiteUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-xs font-mono text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          pkg.cangjie-lang.cn
          <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="py-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div v-for="i in 6" :key="i" class="space-y-1.5">
          <div class="h-3 w-16 rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
          <div class="h-4 w-24 rounded bg-gray-100 dark:bg-dark-elevated animate-pulse" />
        </div>
      </div>

      <!-- Error fallback -->
      <div v-else-if="fetchError || !metadata" class="py-5 text-sm text-gray-500 dark:text-gray-400 flex flex-wrap items-center justify-between gap-3">
        <span>
          {{ t('暂未能获取中心仓实时元数据，你可以直接前往官方中心仓查看。', 'Unable to fetch live registry metadata right now. You can view the package directly on the central registry.') }}
        </span>
        <a
          :href="pkgSiteUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
        >
          {{ t('前往 pkg.cangjie-lang.cn ↗', 'Open pkg.cangjie-lang.cn ↗') }}
        </a>
      </div>

      <!-- Metadata grid -->
      <div v-else class="pt-4 space-y-4">
        <div
          v-if="metadata.yanked"
          class="px-3.5 py-2.5 rounded-md border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 text-xs text-amber-800 dark:text-amber-300"
        >
          {{ t('注意：该包最新版本在中心仓已标记为撤回（yanked）。', 'Note: The latest version of this package is marked as yanked in the registry.') }}
        </div>

        <dl class="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('最新版本', 'Latest Version') }}
            </dt>
            <dd class="mt-1 text-sm font-mono tabular-nums font-medium text-gray-900 dark:text-gray-100">
              {{ metadata.latestVersion ? `v${metadata.latestVersion}` : '—' }}
            </dd>
          </div>

          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('兼容仓颉 SDK', 'Cangjie SDK') }}
            </dt>
            <dd class="mt-1 text-sm font-mono tabular-nums text-gray-900 dark:text-gray-100">
              {{ metadata.cangjieVersion || '—' }}
            </dd>
          </div>

          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('许可证', 'License') }}
            </dt>
            <dd class="mt-1 text-sm font-mono text-gray-900 dark:text-gray-100">
              {{ metadata.license || '—' }}
            </dd>
          </div>

          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('包体积', 'Package Size') }}
            </dt>
            <dd class="mt-1 text-sm font-mono tabular-nums text-gray-900 dark:text-gray-100">
              {{ metadata.sizeLabel || '—' }}
            </dd>
          </div>

          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('发布者', 'Publisher') }}
            </dt>
            <dd class="mt-1 text-sm font-mono text-gray-900 dark:text-gray-100 truncate" :title="metadata.publisher || undefined">
              {{ metadata.publisher || '—' }}
            </dd>
          </div>

          <div>
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('最近更新', 'Updated') }}
            </dt>
            <dd class="mt-1 text-sm font-mono tabular-nums text-gray-900 dark:text-gray-100">
              {{ formatDate(metadata.modified) }}
              <span v-if="metadata.versionCount != null" class="text-xs text-gray-500 dark:text-gray-500">
                · {{ metadata.versionCount }} {{ t('个版本', metadata.versionCount === 1 ? 'version' : 'versions') }}
              </span>
            </dd>
          </div>

          <div v-if="metadata.downloads != null">
            <dt class="text-xs text-gray-500 dark:text-gray-500">
              {{ t('总下载量', 'Downloads') }}
            </dt>
            <dd class="mt-1 text-sm font-mono tabular-nums text-gray-900 dark:text-gray-100">
              {{ formatNumber(metadata.downloads) }}
            </dd>
          </div>
        </dl>
      </div>

      <p class="mt-4 pt-3 border-t border-gray-100 dark:border-dark-border/60 text-xs text-gray-400 dark:text-gray-500">
        {{ t('数据经由 badge.awesomecangjie.com 边缘缓存自 pkg.cangjie-lang.cn', 'Edge-cached from pkg.cangjie-lang.cn via badge.awesomecangjie.com') }}
      </p>
    </div>

    <!-- Part B: README Badges -->
    <div class="card p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-200 dark:border-dark-border">
        <h2 class="text-sm font-semibold text-gray-900 dark:text-gray-100">
          {{ t('README 徽章', 'README Badges') }}
        </h2>
        <a
          :href="badgePageUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 text-xs font-mono text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          {{ t('在 cjpkg-badges 中打开', 'Open in cjpkg-badges') }}
          <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      </div>

      <div class="pt-4 space-y-4">
        <!-- Metric tabs -->
        <div class="flex flex-wrap gap-1.5" role="tablist" :aria-label="t('徽章类型', 'Badge metric')">
          <button
            v-for="metric in METRICS"
            :key="metric"
            type="button"
            role="tab"
            :aria-selected="activeMetric === metric"
            class="px-3 py-1 rounded-full text-xs font-mono transition-colors duration-150 border"
            :class="activeMetric === metric
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-dark-elevated hover:text-gray-900 dark:hover:text-gray-100'"
            @click="activeMetric = metric"
          >
            {{ metric }}
          </button>
        </div>

        <!-- Single active SVG preview -->
        <div class="flex items-center justify-between gap-4 px-4 py-3.5 rounded-md border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg">
          <span class="text-xs font-mono text-gray-400 dark:text-gray-500">
            preview · {{ activeMetric }}
          </span>
          <div class="flex items-center min-h-[22px]">
            <img
              v-if="!badgeLoadError"
              :key="badgeUrl"
              :src="badgeUrl"
              :alt="`${packageName} ${activeMetric} badge`"
              class="h-5"
              @error="badgeLoadError = true"
            >
            <span v-else class="text-xs font-mono text-gray-400 dark:text-gray-500">
              {{ t('徽章预览加载失败', 'Badge preview unavailable') }}
            </span>
          </div>
        </div>

        <!-- Snippet box -->
        <div class="rounded-md border border-gray-200 dark:border-dark-border overflow-hidden">
          <div class="flex items-center justify-between px-3 py-2 bg-gray-50 dark:bg-dark-elevated/50 border-b border-gray-200 dark:border-dark-border">
            <div class="flex items-center gap-1">
              <button
                v-for="fmt in SNIPPET_FORMATS"
                :key="fmt"
                type="button"
                class="px-2 py-0.5 rounded text-xs font-mono uppercase transition-colors"
                :class="activeFormat === fmt
                  ? 'bg-white dark:bg-dark-surface text-gray-900 dark:text-gray-100 shadow-sm border border-gray-200 dark:border-dark-border'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'"
                @click="activeFormat = fmt"
              >
                {{ fmt }}
              </button>
            </div>

            <button
              type="button"
              class="px-2.5 py-0.5 rounded text-xs font-mono transition-colors border"
              :class="copied
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-500'
                : 'border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:border-gray-300 dark:hover:border-dark-elevated'"
              @click="copySnippet"
            >
              {{ copied ? t('已复制', 'Copied') : t('复制', 'Copy') }}
            </button>
          </div>
          <pre class="p-3 overflow-x-auto text-xs font-mono text-gray-800 dark:text-gray-200 bg-white dark:bg-dark-bg select-all"><code>{{ currentSnippet }}</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>
