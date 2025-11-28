import type { CSSProperties, VNodeChild } from 'vue'

export interface OrgTreeNode {
  id: string | number
  label: string
  children?: OrgTreeNode[]
  expanded?: boolean
  disabled?: boolean
  selectable?: boolean
  // 扩展字段
  avatar?: string
  extra?: string
  description?: string
  department?: string
  // 样式控制
  class?: string
  style?: CSSProperties
}

export interface OrgChartProps {
  data: OrgTreeNode[]
  collapsible?: boolean
  selectable?: boolean
  selectionMode?: 'single' | 'multiple'
  direction?: 'horizontal' | 'vertical'
  nodeHeight?: number
  nodeWidth?: number
  // 事件
  onNodeClick?: (node: OrgTreeNode) => void
  onNodeToggle?: (node: OrgTreeNode) => void
  onNodeSelect?: (node: OrgTreeNode) => void
}

export interface OrgChartNodeProps {
  node: OrgTreeNode
  level: number
  index: number
  direction?: 'horizontal' | 'vertical'
  collapsible?: boolean
  selectable?: boolean
  onNodeClick?: (node: OrgTreeNode) => void
  onNodeToggle?: (node: OrgTreeNode) => void
  onNodeSelect?: (node: OrgTreeNode) => void
}