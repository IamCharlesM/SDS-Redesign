import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

// vue-gallery needs a real browser (blueimp-gallery reads window globals), so jsdom gets a stub.
vi.mock('vue-gallery', () => ({ default: { render: h => h('div') } }))

const { default: App } = await import('@/App.vue')
const { default: router } = await import('@/router')

describe('SDS site', () => {
  it('renders the navbar with the main links', () => {
    const wrapper = mount(App, { router })
    expect(wrapper.find('nav.navbar').exists()).toBe(true)
    const links = wrapper.findAll('a.navbar-item').wrappers.map(a => a.text())
    for (const label of ['Home', 'Registration', 'Schedule', 'Staff', 'Contact Us', 'Events', 'Gallery']) {
      expect(links).toContain(label)
    }
  })

  it('has a component for every route', () => {
    const routes = router.getRoutes()
    expect(routes.length).toBeGreaterThan(5)
    for (const route of routes) {
      expect(route.components.default, route.path).toBeTruthy()
    }
  })
})
