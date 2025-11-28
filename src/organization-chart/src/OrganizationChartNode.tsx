import { defineComponent, computed, h } from 'vue'
import type { PropType } from 'vue'
import { NButton, NIcon, NAvatar, NSpace } from 'naive-ui'
import { ChevronDownIcon, ChevronRightIcon } from '../../_internal/icons'
import type { OrgTreeNode, OrgChartNodeProps } from './interface'

// 定义组件
const OrganizationChartNode = defineComponent({
  name: 'OrganizationChartNode',
  props: {
    node: {
      type: Object as PropType<OrgTreeNode>,
      required: true
    },
    level: {
      type: Number,
      default: 0
    },
    index: {
      type: Number,
      default: 0
    },
    direction: {
      type: String as PropType<'horizontal' | 'vertical'>,
      default: 'horizontal'
    },
    collapsible: {
      type: Boolean,
      default: false
    },
    selectable: {
      type: Boolean,
      default: false
    },
    onNodeClick: Function as PropType<(node: OrgTreeNode) => void>,
    onNodeToggle: Function as PropType<(node: OrgTreeNode) => void>,
    onNodeSelect: Function as PropType<(node: OrgTreeNode) => void>
  },
  setup(props: OrgChartNodeProps) {
    const hasChildren = computed(() => {
      return props.node.children && props.node.children.length > 0
    })

    const isExpanded = computed(() => {
      return props.node.expanded !== false
    })

    const handleClick = (e: Event) => {
      e.stopPropagation()
      props.onNodeClick?.(props.node)
    }

    const handleToggle = (e: Event) => {
      e.stopPropagation()
      if (props.collapsible && hasChildren.value) {
        props.onNodeToggle?.(props.node)
      }
    }

    const handleSelect = (e: Event) => {
      e.stopPropagation()
      if (props.selectable && !props.node.disabled) {
        props.onNodeSelect?.(props.node)
      }
    }

    return () => {
      const { node, level, direction, collapsible, selectable } = props

      return (
        <div
          class={[
            'n-organization-chart-node',
            {
              'n-organization-chart-node--selectable': selectable,
              'n-organization-chart-node--disabled': node.disabled
            }
          ]}
        >
          {/* 节点内容 */}
          <div
            class="n-organization-chart-node__content"
            onClick={handleClick}
          >
            <div class="n-organization-chart-node__header">
              <NSpace align="center" size="small">
                {node.avatar && (
                  <NAvatar size="small" src={node.avatar} objectFit="cover" />
                )}
                <div class="n-organization-chart-node__info">
                  <div class="n-organization-chart-node__label">{node.label}</div>
                  {node.description && (
                    <div class="n-organization-chart-node__description">
                      {node.description}
                    </div>
                  )}
                </div>
                {node.extra && (
                  <div class="n-organization-chart-node__extra">{node.extra}</div>
                )}
              </NSpace>
            </div>

            {collapsible && hasChildren.value && (
              <NButton
                text
                size="small"
                class="n-organization-chart-node__toggle"
                onClick={handleToggle}
              >
                <NIcon>
                  {isExpanded.value ? <ChevronDownIcon /> : <ChevronRightIcon />}
                </NIcon>
              </NButton>
            )}
          </div>

          {/* 连接线 */}
          {hasChildren.value && (
            <div class={[
              'n-organization-chart-node__connector',
              `n-organization-chart-node__connector--${direction}`
            ]} />
          )}

          {/* 子节点 */}
          {hasChildren.value && isExpanded.value && (
            <div class={[
              'n-organization-chart-node__children',
              `n-organization-chart-node__children--${direction}`
            ]}>
              {node.children!.map((child, index) => (
                <OrganizationChartNode
                  key={child.id}
                  node={child}
                  level={level + 1}
                  index={index}
                  direction={direction}
                  collapsible={collapsible}
                  selectable={selectable}
                  onNodeClick={props.onNodeClick}
                  onNodeToggle={props.onNodeToggle}
                  onNodeSelect={props.onNodeSelect}
                />
              ))}
            </div>
          )}
        </div>
      )
    }
  }
})

export default OrganizationChartNode