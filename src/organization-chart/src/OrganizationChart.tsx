import { defineComponent, h, ref, watch } from 'vue'
import type { PropType } from 'vue'
import { useTheme, useConfig } from '../../_mixins'
import type { ThemeProps } from '../../_mixins'
import { call, createInjectionKey } from '../../_utils'
import OrganizationChartNode from './OrganizationChartNode'
import type { OrgTreeNode, OrgChartProps } from './interface'
import { orgChartLight } from './styles'
import style from './styles/index.cssr'

export const orgChartInjectionKey = createInjectionKey<{
  props: OrgChartProps
}>('n-org-chart')

export default defineComponent({
  name: 'OrganizationChart',
  props: {
    ...(useTheme.props as ThemeProps<typeof orgChartLight>),
    data: {
      type: Array as PropType<OrgTreeNode[]>,
      required: true
    },
    collapsible: {
      type: Boolean,
      default: true
    },
    selectable: {
      type: Boolean,
      default: false
    },
    selectionMode: {
      type: String as PropType<'single' | 'multiple'>,
      default: 'single'
    },
    direction: {
      type: String as PropType<'horizontal' | 'vertical'>,
      default: 'horizontal'
    },
    nodeHeight: {
      type: Number,
      default: 80
    },
    nodeWidth: {
      type: Number,
      default: 200
    },
    onNodeClick: Function as PropType<(node: OrgTreeNode) => void>,
    onNodeToggle: Function as PropType<(node: OrgTreeNode) => void>,
    onNodeSelect: Function as PropType<(node: OrgTreeNode) => void>
  },
  setup(props: OrgChartProps) {
    const { mergedClsPrefix } = useConfig()
    const themeRef = useTheme(
      'OrganizationChart',
      'OrganizationChart',
      style,
      orgChartLight,
      props,
      mergedClsPrefix
    )

    const selectedNodes = ref<Set<string | number>>(new Set())

    const handleNodeClick = (node: OrgTreeNode) => {
      call(props.onNodeClick, node)
    }

    const handleNodeToggle = (node: OrgTreeNode) => {
      node.expanded = !node.expanded
      call(props.onNodeToggle, node)
    }

    const handleNodeSelect = (node: OrgTreeNode) => {
      if (node.disabled) return

      if (props.selectionMode === 'single') {
        selectedNodes.value.clear()
      }

      if (selectedNodes.value.has(node.id)) {
        selectedNodes.value.delete(node.id)
      } else {
        selectedNodes.value.add(node.id)
      }

      call(props.onNodeSelect, node)
    }

    // 监听数据变化，重置选择状态
    watch(
      () => props.data,
      () => {
        selectedNodes.value.clear()
      }
    )

    return {
      mergedClsPrefix,
      theme: themeRef,
      selectedNodes,
      handleNodeClick,
      handleNodeToggle,
      handleNodeSelect
    }
  },
  render() {
    const { data, collapsible, selectable, direction } = this

    return (
      <div
        class={[
          `${this.mergedClsPrefix}-organization-chart`,
          `${this.mergedClsPrefix}-organization-chart--${direction}`,
          this.theme.class
        ]}
        style={{
          '--node-padding': this.theme.self.nodePadding,
          '--node-border-radius': this.theme.self.nodeBorderRadius,
          '--node-bg-color': this.theme.self.nodeBgColor,
          '--node-border-color': this.theme.self.nodeBorderColor,
          '--node-hover-bg-color': this.theme.self.nodeHoverBgColor,
          '--node-selected-bg-color': this.theme.self.nodeSelectedBgColor,
          '--connector-color': this.theme.self.connectorColor
        }}
      >
        <div class={`${this.mergedClsPrefix}-organization-chart__container`}>
          {data.map((node, index) => (
            <OrganizationChartNode
              key={node.id}
              node={node}
              level={0}
              index={index}
              direction={direction}
              collapsible={collapsible}
              selectable={selectable}
              onNodeClick={this.handleNodeClick}
              onNodeToggle={this.handleNodeToggle}
              onNodeSelect={this.handleNodeSelect}
            />
          ))}
        </div>
      </div>
    )
  }
})