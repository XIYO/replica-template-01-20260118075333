import { defineConfig } from 'vitepress'
import { readFileSync } from 'fs'

const siteConfig = JSON.parse(readFileSync('./site.config.json', 'utf-8'))
const siteUrl = `https://${siteConfig.subdomain}.xiyo.dev`

export default defineConfig({
  title: siteConfig.title,
  description: siteConfig.description,
  lastUpdated: siteConfig.lastUpdated,
  lang: 'ko-KR',

  sitemap: {
    hostname: siteUrl
  },

  head: [
    ['style', {}, `
      :root {
        --vp-c-brand-1: ${siteConfig.accentColor};
        --vp-c-brand-2: ${siteConfig.accentColor}dd;
        --vp-c-brand-3: ${siteConfig.accentColor}bb;
      }
    `]
  ],

  themeConfig: {
    sidebar: [
        {
            "text": "프롬프트 엔지니어링 기초",
            "items": [
                {
                    "text": "프롬프트의 기본 구성 요소",
                    "link": "/fundamentals/introduction-to-prompts"
                },
                {
                    "text": "페르소나 설정 및 역할 부여",
                    "link": "/fundamentals/persona-design"
                },
                {
                    "text": "구분자를 활용한 문맥 분리",
                    "link": "/fundamentals/delimiter-strategies"
                }
            ]
        },
        {
            "text": "고급 프롬프트 기법",
            "items": [
                {
                    "text": "퓨샷(Few-shot) 학습 활용",
                    "link": "/advanced-strategies/few-shot-prompting"
                },
                {
                    "text": "생각의 사슬(CoT) 추론",
                    "link": "/advanced-strategies/chain-of-thought"
                },
                {
                    "text": "환각 현상 방지 및 사실 검증",
                    "link": "/advanced-strategies/hallucination-prevention"
                }
            ]
        }
    ],
    socialLinks: [
      { icon: 'github', link: `https://github.com/${siteConfig.githubRepo}` }
    ]
  }
})
