import { ref, watch } from 'vue'

/**
 * 防抖 ref — 等值稳定 `delay` ms 后才提交
 * 用法: const debouncedSearch = useDebouncedRef(searchInput,300)
 */
export function useDebouncedRef<T>(source: Ref<T>, delay = 300) {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null

  watch(source, (val) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = val
    }, delay)
  })

  return debounced
}

import type { Ref } from 'vue'
