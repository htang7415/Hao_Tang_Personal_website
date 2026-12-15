export type Contribution = {
  id: string;
  title: string;
  status: string;
  summary: string;
  result: string;
  url: string;
};

export type OpenSourceProject = {
  id: string;
  name: string;
  focus: string;
  contributions: Contribution[];
};

// Statuses verified with the GitHub API on December 15, 2026. Update when upstream state changes.
export const openSource: OpenSourceProject[] = [
  {
    id: 'vllm',
    name: 'vLLM',
    focus: 'KV-cache admission and event attribution in the V1 scheduler',
    contributions: [
      {
        id: 'vllm-66331',
        title: 'Request-bounded cache-aware admission',
        status: 'Open · approved by a contributor, maintainer review pending',
        summary:
          'Cache-aware admission ranked waiting requests by prefix residency the request could not reuse (prompt log-probability scoring recomputes its suffix), so a scoring request was admitted first and evicted blocks its peer needed. The probe now honors the request\'s own reuse limit.',
        result:
          'In a controlled CPU scheduler reproduction, peer recomputation fell from 65 to 1 token and total scheduled prompt tokens from 162 to 98. GPU throughput and time to first token are unmeasured.',
        url: 'https://github.com/vllm-project/vllm/pull/66331',
      },
      {
        id: 'vllm-65814',
        title: 'Producer attribution for KV events',
        status: 'Open · conflicts, coordinating in RFC #65548',
        summary:
          'Adds an opt-in source to KV store, remove, and clear events so consumers can tell a native cache event from each connector\'s event when hashes collide, through ZMQ publication and bounded replay.',
        result:
          'Disabled, it emits identical bytes. Enabled, a 512-event batch grows from 60.7 KB to 101.6 KB and encoding drops from 13.8M to 8.9M events/s in a CPU microbenchmark.',
        url: 'https://github.com/vllm-project/vllm/pull/65814',
      },
    ],
  },
  {
    id: 'llm-d',
    name: 'llm-d',
    focus: 'Routing, Prefill/Decode scheduling, and autoscaling signals',
    contributions: [
      {
        id: 'llm-d-3972',
        title: 'Opt-in exploration in the weighted picker',
        status: 'Merged Nov. 15, 2026 · in v1.1.0',
        summary:
          'One probability draw per returned list lets a zero-score endpoint lead, so endpoints the scorer never favors can still receive traffic. Default routing is unchanged.',
        result:
          'A 5% budget produced 4.82–5.18% zero-score first picks across controlled Go test cells, against 0% before. It does not claim a production throughput or latency gain.',
        url: 'https://github.com/llm-d/llm-d-router/pull/3972',
      },
      {
        id: 'llm-d-3965',
        title: 'Prefill/Decode overflow guards',
        status: 'Open · review required',
        summary:
          'Revision screening checks capacity in both Prefill and Decode, so overflow does not land on a revision whose Decode side is full.',
        result:
          'In an asymmetric simulated fixture, successful requests went from 0/3 to 3/3. Capacity is observed, not atomically reserved.',
        url: 'https://github.com/llm-d/llm-d-router/pull/3965',
      },
      {
        id: 'llm-d-5027',
        title: 'Booked sequence slots',
        status: 'Open · review required',
        summary:
          'Opt-in accounting for requests that occupy several engine sequences, which an in-flight request count hides. It is an observable signal only; nothing routes on it yet.',
        result: 'Adds no allocations: 664 B and 15 allocations per dispatch cycle with and without the option.',
        url: 'https://github.com/llm-d/llm-d-router/pull/5027',
      },
      {
        id: 'llm-d-1662',
        title: 'Autoscaling signal comparison and decode slot guard',
        status: 'Two open drafts · simulation only',
        summary:
          'Compares KV occupancy, engine running requests, and router in-flight requests as KEDA triggers in one pool, and proposes a decode-only running-request trigger beside the merged KV and waiting baseline.',
        result:
          'No signal won everywhere. At 64 slots and 120 s startup, running-request scaling raised shared-prefix joint-SLO attainment from 19.58% to 72.21% at about 2.7× the replica-seconds, while KV led on cold long-context work (56.91% vs 8.86%). Public-substitute simulation; live GPU runs are pending.',
        url: 'https://github.com/llm-d/llm-d-autoscaling/pull/1662',
      },
    ],
  },
];
