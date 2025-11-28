import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OrganizationChart from '../src/OrganizationChart'

describe('OrganizationChart', () => {
  it('renders basic org chart', () => {
    const wrapper = mount(OrganizationChart, {
      props: {
        data: [
          {
            id: 1,
            label: 'Root Node',
            children: [{ id: 2, label: 'Child Node' }]
          }
        ]
      }
    })

    expect(wrapper.find('.n-org-chart').exists()).toBe(true)
    expect(wrapper.find('.n-org-node__label').text()).toBe('Root Node')
  })

  it('handles node click', async () => {
    const wrapper = mount(OrganizationChart, {
      props: {
        data: [{ id: 1, label: 'Test Node' }],
        onNodeClick: vi.fn()
      }
    })

    await wrapper.find('.n-org-node').trigger('click')
    expect(wrapper.emitted('nodeClick')).toBeTruthy()
  })
})
