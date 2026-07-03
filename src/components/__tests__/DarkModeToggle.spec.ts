import { describe, it, expect, beforeEach, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import DarkModeToggle from '../DarkModeToggle.vue'
import { useDark } from '@vueuse/core'
import { ref } from 'vue'

vi.mock('@vueuse/core', () => ({
  useDark: vi.fn<() => ReturnType<typeof useDark>>()
}))

const mockedUseDark = vi.mocked(useDark)

describe('DarkModeToggle', () => {
  it('renders properly', () => {
    const wrapper = mount(DarkModeToggle)
    expect(wrapper.exists()).toBe(true)
  })

  describe('When dark mode is off', () => {
    beforeEach(async () => {
      mockedUseDark.mockReturnValue(ref(false) as ReturnType<typeof useDark>)
    })

    it('displays "Light Mode"', () => {
      const wrapper = mount(DarkModeToggle)
      expect(wrapper.find('.toggle-label').text()).toBe('Light Mode')
    })

    it('checkbox is unchecked', () => {
      const wrapper = mount(DarkModeToggle)
      const checkbox = wrapper.find('#dark-mode-toggle')
      expect((checkbox.element as HTMLInputElement).checked).toBe(false)
    })
  })

  describe ('When dark mode is on', () => {
    beforeEach(async () => {
      mockedUseDark.mockReturnValue(ref(true) as ReturnType<typeof useDark>)
    })

    it('displays "Dark Mode"', () => {
      const wrapper = mount(DarkModeToggle)
      expect(wrapper.find('.toggle-label').text()).toBe('Dark Mode')
    })

    it('checkbox is checked', () => {
      const wrapper = mount(DarkModeToggle)
      const checkbox = wrapper.find('#dark-mode-toggle')
      expect((checkbox.element as HTMLInputElement).checked).toBe(true)
    })
  })
})
