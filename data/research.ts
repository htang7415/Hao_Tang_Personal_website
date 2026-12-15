import { ResearchItem } from '../types';

export const researchItems: ResearchItem[] = [
  {
    id: 'polydit',
    title: 'PolyDiT: Scalable Multi-Representation Diffusion Transformers',
    typeOrVenue: 'Research Assistant, UW-Madison · Sept. 2024 - Aug. 2025',
    summary:
      'Masked discrete Diffusion Transformers across five representations (character, BPE, constrained tokens, fragments, graphs), testing how representation and model size shape generation and learned features.',
    tags: ['Diffusion Models', 'Transformers', 'Distributed Training'],
    links: {
      code: 'https://github.com/htang7415/PolyDiT'
    },
    featured: true,
    highlights: `
- Built a PyTorch DDP (NCCL) trainer for 10.9M-681.1M-parameter denoisers; ran on 2 nodes × 4 H100 GPUs.
- Evaluated 200,000 generations across five representations and four sizes: no single representation won both validity and property prediction.
- Medium pretrained backbones improved held-out R^2 in 33 of 40 matched probe cells; the character-token Ea probe rose from 0.883 to 0.943 (frozen features, configurations with different schedules and capacities).
`
  },
  {
    id: 'rl-inverse-design',
    title: 'RL-Aligned Conditional Diffusion Transformer for Targeted Generation',
    typeOrVenue: 'Research Assistant, UW-Madison · Sept. 2025 - Mar. 2026',
    summary:
      'Treats reverse diffusion as a policy: a conditional masked Diffusion Transformer is aligned to a multi-constraint reward with PPO, GRPO, and DPO under KL control.',
    tags: ['Diffusion', 'Post-Training', 'Reinforcement Learning', 'PyTorch'],
    featured: true,
    highlights: `
- A 10.9M-parameter conditional DiT trained on 1,250 labeled condition rows raised discovery hit rate from 66.9% (frozen guidance) to 93.2%.
- RL alignment raised the hit rate among returned candidates to 98.9% with PPO (79.7% quota fill) and 98.2% with GRPO (93.5% fill).
- Counting unfilled slots as misses reverses the ranking: 93.2% conditional, 91.9% GRPO, 78.9% PPO.
`
  },
  {
    id: 'uq-benchmark',
    title: 'Uncertainty-Aware ML Model Selection Benchmark',
    typeOrVenue: 'Nov. 2023 - Apr. 2024 · JCIM, 2025',
    summary:
      'A benchmark for choosing uncertainty-aware models for property prediction across in-distribution, out-of-distribution, high-Tg, and polymer-family settings. Published in the Journal of Chemical Information and Modeling.',
    tags: ['Uncertainty Quantification', 'Bayesian ML', 'Calibration'],
    links: {
      pdf: 'https://pubs.acs.org/doi/full/10.1021/acs.jcim.5c00550',
      code: 'https://github.com/htang7415/Polymer_UQ'
    },
    featured: true,
    highlights: `
- Designed the methodology and implemented the evaluation framework: nine UQ methods on 15,334 samples (Tg, Eg, Tm, Td), scored on R^2, Spearman error ranking, and calibration area.
- No method wins everywhere: Ensemble ranks first in-distribution, BNN-MCMC and GPR tie on experimental Tg OOD (GPR calibrates well but ranks errors weakly), and BNN-MCMC leads on simulation-derived OOD.
`
  },
  {
    id: 'siga',
    title: 'Stochastic Isogeometric Reliability Modeling',
    typeOrVenue: 'Sept. 2020 - Mar. 2022 · Reliability Engineering & System Safety, 2023',
    summary:
      'A stochastic isogeometric analysis framework for composite-shell buckling under thickness, material-property, and fiber-angle uncertainty.',
    tags: ['Stochastic Modeling', 'Reliability', 'Isogeometric Analysis'],
    links: {
      pdf: 'https://www.sciencedirect.com/science/article/pii/S0951832022005270'
    },
    featured: true,
    highlights: `
- Modeled thickness, material-property, and fiber-angle uncertainty as spatial random fields using Karhunen-Loeve expansion and isogeometric Galerkin projection.
- Kept buckling-statistic errors below 1.5% against 10,000-sample Monte Carlo (SFEM reached 6.72%), and matched SFEM's reliability accuracy in 11 s instead of 515 s.
`
  }
];
