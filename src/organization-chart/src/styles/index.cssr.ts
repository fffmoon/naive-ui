import { c, cB, cE, cM } from '../../../_utils/cssr'

// 组织架构图样式
export default c([
  cB('organization-chart', {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  }, [
    cE('container', {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative'
    })
  ]),
  cB('organization-chart-node', {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    margin: '20px 10px'
  }, [
    cE('content', {
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--node-padding)',
      borderRadius: 'var(--node-border-radius)',
      border: '1px solid var(--node-border-color)',
      backgroundColor: 'var(--node-bg-color)',
      position: 'relative',
      zIndex: 2,
      transition: 'all 0.2s ease-in-out',
      minWidth: '200px',
      cursor: 'pointer'
    }, [
      cM('selectable', {
        '&:hover': {
          backgroundColor: 'var(--node-hover-bg-color)',
          borderColor: 'var(--node-selected-bg-color)'
        }
      }),
      cM('selected', {
        backgroundColor: 'var(--node-selected-bg-color)',
        borderColor: 'var(--node-selected-bg-color)',
        color: '#fff'
      })
    ]),
    cE('header', {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }),
    cE('info', {
      display: 'flex',
      flexDirection: 'column'
    }),
    cE('label', {
      fontSize: '14px',
      fontWeight: '600',
      color: 'var(--text-color)'
    }),
    cE('description', {
      fontSize: '12px',
      color: 'var(--text-color-2)',
      marginTop: '4px'
    }),
    cE('extra', {
      fontSize: '12px',
      color: 'var(--text-color-3)',
      marginLeft: '8px'
    }),
    cE('toggle', {
      marginLeft: '8px'
    }),
    cE('children', {
      display: 'flex',
      position: 'relative',
      marginTop: '40px',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: '-20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '1px',
        height: '20px',
        backgroundColor: 'var(--connector-color)'
      }
    }, [
      // 水平布局的子节点
      cM('horizontal', {
        flexDirection: 'row',
        justifyContent: 'center',
        '&::before': {
          top: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '20px'
        }
      }),
      // 垂直布局的子节点
      cM('vertical', {
        flexDirection: 'column',
        alignItems: 'center',
        '&::before': {
          top: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '20px'
        }
      })
    ]),
    // 连接线样式
    cE('connector', {
      position: 'absolute',
      backgroundColor: 'var(--connector-color)',
      zIndex: 1
    }, [
      // 垂直连接线（从父节点到子节点容器）
      cM('vertical', {
        top: '100%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '1px',
        height: '20px'
      }),
      // 水平连接线（在子节点之间）
      cM('horizontal', {
        top: '50%',
        transform: 'translateY(-50%)',
        height: '1px'
      })
    ])
  ])
])