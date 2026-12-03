import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '极光 AI 工具',
  description: '极光 AI 产品工具集，提供开发、集成与运营相关的 AI 产品和工具。',
  base: '/',
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#007dec' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/jiguang-logo.png' }]
  ],
  themeConfig: {
    logo: { src: '/jiguang-logo.png', alt: '极光官方标识' },
    siteTitle: '极光 AI 工具',
    nav: [
      { text: '极光官网', link: 'https://www.jiguang.cn/' },
      { text: '开发者文档', link: 'https://docs.jiguang.cn/jpush' },
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '命令参考', link: '/reference/commands', activeMatch: '/reference/' },
      { text: 'Skill', link: 'https://github.com/jiguang-ai/jiguang-skill' }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/jiguang-ai' }],
    sidebar: [
      { text: '开始使用', items: [
        { text: '快速开始', link: '/guide/getting-started' },
        { text: '安装与环境', link: '/guide/installation' },
        { text: '登录授权', link: '/guide/authentication' }
      ] },
      { text: '核心功能', items: [
        { text: '产品与 Skill 管理', link: '/guide/skills' },
        { text: 'SDK 集成与诊断', link: '/guide/diagnostics' },
        { text: '应用与消息数据', link: '/guide/queries' },
        { text: '单设备验证推送', link: '/guide/push' },
        { text: '官方文档与知识', link: '/guide/documents' }
      ] },
      { text: '参考与维护', items: [
        { text: '命令速查', link: '/reference/commands' },
        { text: '输出与错误处理', link: '/reference/output' },
        { text: '升级与卸载', link: '/guide/maintenance' },
        { text: '支持范围与限制', link: '/guide/support' },
        { text: '隐私与数据说明', link: '/guide/privacy' },
        { text: '常见问题', link: '/guide/faq' }
      ] }
    ],
    search: { provider: 'local', options: {
      detailedView: true,
      miniSearch: { options: { tokenize: (text: string) => {
        if (typeof Intl.Segmenter === 'undefined') return text.match(/[\p{Script=Han}]|[a-zA-Z0-9_]+/gu) || []
        return Array.from(new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text))
          .filter(item => item.isWordLike).map(item => item.segment)
      } } },
      locales: { root: { translations: {
      button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
      modal: { noResultsText: '没有找到相关内容', resetButtonTitle: '清除搜索',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
    } } } } },
    outline: { level: [2, 3], label: '本页内容' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观', sidebarMenuLabel: '菜单', returnToTopLabel: '回到顶部',
    footer: { message: '软件使用条款以官方安装包中的 LICENSE.md 为准。', copyright: '极光 · Jiguang' }
  }
})
