import type { Theme } from '../../../_mixins'
import { commonLight } from '../../../_styles/common'
import type { ThemeCommonVars } from '../../../_styles/common'

export interface OrgChartThemeVars {
  nodeBorderColor?: string
  nodeBgColor?: string
  nodeHoverBgColor?: string
  nodeSelectedBgColor?: string
  connectorColor?: string
  nodePadding?: string
  nodeBorderRadius?: string
}

export const orgChartLight: Theme<'OrganizationChart', OrgChartThemeVars> = {
  name: 'OrganizationChart',
  common: commonLight,
  self(vars: ThemeCommonVars) {
    const {
      borderColor,
      primaryColor,
      borderRadius,
      hoverColor,
      textColor2,
      fontSize
    } = vars
    return {
      nodeBorderColor: borderColor,
      nodeBgColor: '#fff',
      nodeHoverBgColor: hoverColor,
      nodeSelectedBgColor: primaryColor,
      connectorColor: borderColor,
      nodePadding: '12px 16px',
      nodeBorderRadius: borderRadius
    }
  }
}
