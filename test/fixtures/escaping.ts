import { createStore } from '@harlem/core'
import { defineNuxtPlugin } from '#imports'
import { strings } from './strings'

const { state, mutation } = createStore('escaping', { record: {} as Record<string, string> })

const setRecord = mutation<Record<string, string>>('setRecord', (state, payload) => {
  state.record = payload
})

export default defineNuxtPlugin(() => {
  if (import.meta.server) {
    setRecord(Object.fromEntries(strings.map(value => [value, value])))
  }
  else {
    Object.assign(window, { __escapingRecord: JSON.stringify(state.record) })
  }
})
