export interface CaseStudyInfo {
  slug: string;
  title: string;
  description: string;
  industry: string;
  techStack: string[];
  difficulty: "intermediate" | "advanced";
}

export const caseStudies: CaseStudyInfo[] = [
  {
    slug: "internal-knowledge-bot",
    title: "사내 지식 검색 봇",
    description:
      "사내 문서(Confluence, Notion)를 RAG 기반으로 검색하여 직원 질문에 답변하는 챗봇 구축 사례",
    industry: "Enterprise",
    techStack: ["RAG", "Embedding", "Vector DB", "Chunking"],
    difficulty: "intermediate",
  },
  {
    slug: "production-rag-system",
    title: "운영 가능한 RAG 시스템",
    description:
      "프로토타입에서 프로덕션까지, RAG 시스템의 안정적 운영을 위한 아키텍처와 모니터링 전략",
    industry: "Platform",
    techStack: ["RAG", "Observability", "Evaluation", "Cost Optimization"],
    difficulty: "advanced",
  },
  {
    slug: "code-search-assistant",
    title: "코드 검색 어시스턴트",
    description:
      "대규모 모노레포에서 의미 기반 코드 검색을 구현한 사례. AST 청킹, 코드 Embedding, Hybrid Search 적용",
    industry: "Developer Tools",
    techStack: ["Code Embedding", "AST Parser", "Hybrid Search", "Reranker"],
    difficulty: "advanced",
  },
  {
    slug: "multi-agent-system",
    title: "Multi-Agent 고객 지원 시스템",
    description:
      "복잡한 고객 요청을 전문화된 에이전트들이 분할 처리하는 Multi-Agent 아키텍처 구축 사례",
    industry: "Customer Service",
    techStack: ["Multi-Agent", "ReAct", "Tool Calling", "Orchestration"],
    difficulty: "advanced",
  },
  {
    slug: "intentflow-edge-cloud",
    title: "intentflow — Edge–Cloud 차량용 AI 에이전트 & AI DevOps 실전",
    description:
      "온디바이스 Edge NLU와 Cloud /v1/edge/query로 나눈 차량용 AI 에이전트의 Phase 0~16 실측·실패 12가지, AI DevOps 6부작 핵심 개념 매핑",
    industry: "Automotive · AI DevOps",
    techStack: ["Edge–Cloud", "NLU", "Graceful Degradation", "Guardrails", "Eval", "Observability"],
    difficulty: "advanced",
  },
  {
    slug: "peca-daily-vocab",
    title: "패카스쿨 일일 영단어 — 세 아이를 위한 가족 전용 영단어 앱 제작기",
    description:
      "교육부 기본 어휘 3,000개를 대조해 채운 34팩 3,136단어, SRS 복습, 오프라인 TTS로 만든 가족 전용 학습 앱과 운영 중 잡은 버그",
    industry: "Education · Family",
    techStack: ["FastAPI", "SQLite", "SRS", "Kokoro TTS", "pytest"],
    difficulty: "intermediate",
  },
];
