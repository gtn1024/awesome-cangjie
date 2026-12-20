<script setup lang="ts">
import { inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ packages: string[] }>()
const active = defineModel<string>({ required: true })
const t = inject<(_zh: string, _en: string) => string>('t')!
const bar = ref<HTMLElement>()
const rail = ref<HTMLElement>()
const list = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const overflow = ref(false)
const open = ref(false)
let observer: ResizeObserver

function reveal() {
  const el = rail.value
  const tab = list.value?.querySelector<HTMLElement>('[aria-selected="true"]')
  if (!el || !tab)
    return
  const left = tab.getBoundingClientRect().left - el.getBoundingClientRect().left
  if (left < 0 || left + tab.offsetWidth > el.clientWidth)
    el.scrollLeft += left - Math.max(0, (el.clientWidth - tab.offsetWidth) / 2)
}

watch(active, reveal, { flush: 'post' })

function closeOutsideFocus(event: FocusEvent) {
  if (!bar.value?.contains(event.relatedTarget as Node | null))
    open.value = false
}

function closeOutside(event: Event) {
  if (!bar.value?.contains(event.target as Node))
    open.value = false
}

onMounted(() => {
  observer = new ResizeObserver(() => {
    overflow.value = list.value!.scrollWidth > bar.value!.clientWidth
    if (!overflow.value)
      open.value = false
    nextTick(reveal)
  })
  observer.observe(bar.value!)
  observer.observe(list.value!)
  document.addEventListener('pointerdown', closeOutside)
})

onBeforeUnmount(() => {
  observer.disconnect()
  document.removeEventListener('pointerdown', closeOutside)
})

function select(pkg: string) {
  open.value = false
  active.value = pkg
  list.value?.querySelectorAll('button')[props.packages.indexOf(pkg)]?.focus({ preventScroll: true })
  nextTick(reveal)
}

function move(event: KeyboardEvent, index: number, inMenu = false) {
  const count = props.packages.length
  const keys: Record<string, number> = {
    Home: 0,
    End: count - 1,
    [inMenu ? 'ArrowDown' : 'ArrowRight']: (index + 1) % count,
    [inMenu ? 'ArrowUp' : 'ArrowLeft']: (index + count - 1) % count,
  }
  const target = keys[event.key]
  if (typeof target !== 'number')
    return
  event.preventDefault()
  if (inMenu)
    menu.value?.querySelectorAll('button')[target]?.focus()
  else
    select(props.packages[target])
}

async function toggle() {
  open.value = !open.value
  await nextTick()
  const selected = menu.value?.querySelector<HTMLElement>('[aria-current="true"]')
  selected?.focus({ preventScroll: true })
  if (selected && menu.value)
    menu.value.scrollTop = selected.offsetTop - menu.value.clientHeight / 2
}
</script>

<template>
  <div
    ref="bar"
    class="relative flex border-b border-gray-200 dark:border-dark-border"
    @focusout="closeOutsideFocus"
    @keydown.esc="open = false; trigger?.focus()"
  >
    <div ref="rail" class="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div ref="list" role="tablist" :aria-label="t('中心仓包', 'Registry packages')" class="flex w-max gap-5 px-1">
        <button
          v-for="(pkg, index) in packages"
          :id="`pkg-tab-${index}`"
          :key="pkg"
          role="tab"
          aria-controls="package-panel"
          :aria-selected="pkg === active"
          :tabindex="pkg === active ? 0 : -1"
          class="border-b-2 py-3 font-mono text-[13px] outline-offset-[-3px] transition-colors"
          :class="pkg === active
            ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
            : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'"
          @click="select(pkg)"
          @keydown="move($event, index)"
        >
          {{ pkg }}
        </button>
      </div>
    </div>
    <button
      v-if="overflow"
      ref="trigger"
      class="flex w-11 shrink-0 items-center justify-center border-l border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-dark-border dark:text-gray-300 dark:hover:bg-dark-elevated"
      :aria-label="t('所有包', 'All packages')"
      :aria-expanded="open"
      @click="toggle"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5" :class="{ 'rotate-180': open }" aria-hidden="true">
        <path d="m5 8 5 5 5-5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <div
      v-if="open"
      ref="menu"
      class="absolute right-0 top-full z-20 mt-2 max-h-72 w-max max-w-full overflow-y-auto rounded-lg border border-gray-200 bg-white p-1.5 shadow-lg dark:border-dark-border dark:bg-dark-bg"
    >
      <button
        v-for="(pkg, index) in packages"
        :key="pkg"
        :aria-current="pkg === active"
        class="flex w-full items-center justify-between gap-3 break-all rounded-md px-3 py-2 text-left font-mono text-xs hover:bg-gray-100 dark:hover:bg-dark-elevated"
        :class="pkg === active ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300' : 'text-gray-700 dark:text-gray-200'"
        @click="select(pkg)"
        @keydown="move($event, index, true)"
      >
        {{ pkg }}
        <span v-if="pkg === active" aria-hidden="true">✓</span>
      </button>
    </div>
  </div>
</template>
