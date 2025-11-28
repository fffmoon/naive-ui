<markdown>
# Basic
</markdown>

<script>
import { defineComponent, ref } from 'vue'
import OrganizationChart from '../../index'

export default defineComponent({
  name: 'OrgChartDemo',
  components: {
    OrganizationChart
  },
  setup() {
    const orgData = ref([
      {
        id: 1,
        label: 'CEO',
        description: '首席执行官',
        avatar: '/avatars/ceo.jpg',
        expanded: true,
        children: [
          {
            id: 2,
            label: 'CTO',
            description: '技术总监',
            avatar: '/avatars/cto.jpg',
            expanded: true,
            children: [
              {
                id: 3,
                label: '前端团队',
                description: '前端开发组',
                avatar: '/avatars/frontend.jpg'
              },
              {
                id: 4,
                label: '后端团队',
                description: '后端开发组',
                avatar: '/avatars/backend.jpg'
              }
            ]
          },
          {
            id: 5,
            label: 'CFO',
            description: '财务总监',
            avatar: '/avatars/cfo.jpg',
            children: [
              {
                id: 6,
                label: '会计部',
                description: '财务会计',
                avatar: '/avatars/accounting.jpg'
              }
            ]
          }
        ]
      }
    ])

    const handleNodeClick = (node) => {
      console.log('节点点击:', node)
    }

    const handleNodeToggle = (node) => {
      console.log('节点展开/折叠:', node)
    }

    const handleNodeSelect = (node) => {
      console.log('节点选择:', node)
    }

    return {
      orgData,
      handleNodeClick,
      handleNodeToggle,
      handleNodeSelect
    }
  }
})
</script>

<template>
  <div class="demo-container">
    <OrganizationChart :data="orgData" collapsible selectable @node-click="handleNodeClick" @node-toggle="handleNodeToggle"
      @node-select="handleNodeSelect" />
  </div>
</template>


<style scoped>
.demo-container {
  padding: 20px;
  background: #f5f5f5;
  min-height: 400px;
}
</style>
