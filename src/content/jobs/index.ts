/**
 * 在招岗位清单 —— 全站唯一岗位数据源（极简版，2026-11-10）。
 *
 * 维护方式（改岗位只有三种操作，都在本文件内完成）：
 *   - 上架：在下面数组里照格式加一段
 *   - 下架：删掉对应那一段
 *   - 改 JD：直接改 responsibilities 里的文字
 *
 * 没有独立文件、没有薪资/机构标签等易变字段。
 * slug 生成后不要改（分享链接可能已外发）。
 */
import type { Job } from '@/types/job'

const jobs: Job[] = [
  // ===================== 香港 · QR / QRE =====================


  {
    slug: 'deep-learning-quant-researcher-hk',
    title: '深度学习量化研究员',
    location: '香港',
    responsibilities: [
      '设计并构建应用于量化 alpha 研究的核心深度学习管线，覆盖数据准备、分布式训练、评估到生产部署',
      '主导研究议程的重要部分，跑通完整实证闭环：问题定义、模型设计、训练、验证与绩效归因',
      '在低信噪比领域树立研究纪律标杆：严格的样本外规范、泄漏防护，以及与简单基线的诚实对比',
      '作为深度学习专业知识的中心：指导架构选择与训练诊断、评审模型设计、影响模型评估与晋升标准',
      '构建标准化的训练与推理接口及可复用组件，让模型在团队与系统间顺畅流转',
    ],
  },
  {
    slug: 'quantitative-researcher-hk',
    title: '量化研究员（股票中高频）',
    location: '香港',
    responsibilities: [
      '运用严谨的统计分析，在技术面数据与另类数据上寻找全球股票市场的 alpha',
      '进行假设检验、特征设计与回测，持续改进 alpha 想法',
      '维护并改进研究流水线，包括 alpha 生成、组合构建、回测与变现',
      '维护并改进生产环境中的组合交易',
    ],
  },

  // ===================== 上海 · AI 方向 =====================

  {
    slug: 'machine-learning-sh',
    title: '机器学习（可实习）',
    location: '上海',
    responsibilities: [
      '研究探索前沿的机器学习算法，并将它们应用到证券价格预测中',
    ],
  },

  {
    slug: 'ai-agent-engineer-sh',
    title: 'AI Agent 开发工程师（可实习）',
    location: '上海',
    responsibilities: [
      '参与 AI Agent 相关系统的设计、开发和维护',
      '参与大模型应用在内部业务场景中的落地，包括 Prompt、工具调用、检索增强等模块的开发与优化',
      '参与 AI 应用评测体系建设，包括样本整理、效果分析、问题定位与迭代优化',
      '参与相关基础组件、服务接口和工程框架的设计与实现',
      '跟踪主流大模型、Agent 框架及相关技术发展，参与技术调研与原型验证',
    ],
  },
]

export function getAllJobs(): Job[] {
  return jobs
}

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find((j) => j.slug === slug)
}
