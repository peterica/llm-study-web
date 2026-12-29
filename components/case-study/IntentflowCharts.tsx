import MeasureComparisonChart from "./MeasureComparisonChart";

// 수치 출처는 모두 공개 저장소 peterica/intentflow의 문서와 PR이다.
const STAGE_1 = "var(--chart-measure-stage-1)";
const STAGE_2 = "var(--chart-measure-stage-2)";
const STAGE_3 = "var(--chart-measure-stage-3)";

/** docs/PHASE5_OLLAMA_EVAL.md */
export function IntentflowModelChart() {
  return (
    <MeasureComparisonChart
      title="7B는 1.2초 예산을 거의 지키지 못했다"
      series={[
        { label: "qwen2.5:7b-instruct", color: "var(--chart-measure-a)" },
        { label: "qwen2.5:3b-instruct", color: "var(--chart-measure-b)" },
      ]}
      panels={[
        {
          title: "비율 (%, 높을수록 좋음)",
          unit: "%",
          max: 100,
          digits: 1,
          rows: [
            { label: "ONLINE 1200ms 통과율", values: [9.1, 96.4] },
            { label: "DEGRADED 400ms 통과율", values: [0, 0] },
            { label: "exact-match, 제한 적용", values: [39.3, 77.5] },
          ],
        },
        {
          title: "LLM 지연 (ms, 낮을수록 좋음)",
          unit: "ms",
          max: 1500,
          digits: 1,
          rows: [{ label: "p50", values: [1466.3, 662.9] }],
        },
      ]}
      note="골든셋 89건, 각 1회 실행. Apple M1 Pro 16GiB 한 대, Q4_K_M 양자화. 임베딩과 벡터 검색은 스텁이다. 통과율은 정확도가 아니다."
    />
  );
}

/** docs/PHASE7_UNCONFIRMED_ACTIONS.md, docs/PHASE7_MEDIA_CLARIFY.md */
export function IntentflowUnconfirmedChart() {
  return (
    <MeasureComparisonChart
      title="확인 없이 실행되는 오답이 줄었다"
      series={[
        { label: "Phase 7 이전", color: STAGE_1 },
        { label: "PR #29 뒤", color: STAGE_2 },
        { label: "PR #33 뒤", color: STAGE_3 },
      ]}
      panels={[
        {
          title: "확인 없이 실행되는 오답 (건, 낮을수록 좋음)",
          unit: "건",
          max: 12,
          rows: [
            { label: "골든셋 89건", values: [[10, 11], [1, 2], [0, 1]] },
            { label: "OOD 30건", values: [[8, 9], 0, 0] },
            { label: "블라인드 40건", values: [null, [1, 2], 0] },
          ],
        },
      ]}
      note="qwen2.5:3b-instruct, 1.2초 제한 적용, 코드마다 5회 실행. 세트마다 전체 건수가 다르다. OOD의 PR #29 값은 다시 쟀을 때 0~1건이었고, 0건에는 시간 초과로 답이 버려진 몫이 있다. 세 세트 모두 지금은 블라인드가 아니다."
    />
  );
}

/** docs/PHASE7_MEDIA_CLARIFY.md 2절 */
export function IntentflowBlindSetChart() {
  return (
    <MeasureComparisonChart
      title="블라인드 40건: 세트를 보기 전과 본 뒤를 나눠 읽어야 한다"
      series={[
        { label: "PR #33 이전", color: STAGE_1 },
        { label: "보기 전에 고정한 규칙", color: STAGE_2 },
        { label: "본 뒤 보완한 규칙 (블라인드 아님)", color: STAGE_3 },
      ]}
      panels={[
        {
          title: "exact-match (%, 높을수록 좋음)",
          unit: "%",
          max: 100,
          digits: 1,
          rows: [{ label: "exact-match", values: [[47.5, 55], [80, 82.5], [87.5, 90]] }],
        },
        {
          title: "답하지 못한 발화 (건, 낮을수록 좋음)",
          unit: "건",
          max: 12,
          rows: [
            { label: "불필요한 되묻기", values: [[9, 11], [3, 4], [2, 3]] },
            { label: "시간 초과", values: [[6, 8], [4, 5], [1, 2]] },
          ],
        },
      ]}
      note="qwen2.5:3b-instruct, 1.2초 제한 적용, 코드마다 5회 실행. 일반화의 근거로 쓸 수 있는 값은 보기 전에 고정한 80.0~82.5%뿐이다. 이 블라인드 세트는 더 이상 블라인드가 아니다."
    />
  );
}

/** PR #38 본문의 CI timing 표 */
export function IntentflowCiChart() {
  return (
    <MeasureComparisonChart
      title="CI 설치 캐시: 적중하면 빨라지고, 만드는 첫 실행은 느려진다"
      series={[
        { label: "이전 (pip 캐시만)", color: STAGE_1 },
        { label: "캐시를 만드는 첫 실행", color: STAGE_2 },
        { label: "캐시 적중", color: STAGE_3 },
      ]}
      panels={[
        {
          title: "걸린 시간 (초, 낮을수록 좋음)",
          unit: "초",
          max: 150,
          rows: [
            { label: "job 전체", values: [102, 147, 67] },
            { label: "Install dependencies", values: [45, 68, 2] },
          ],
        },
      ]}
      note="GitHub Actions에서 각 1회 실행한 값이다. 캐시 적중 때는 가상환경을 복원하는 11초가 따로 들고, 이 시간은 job 전체에 들어 있다."
    />
  );
}

/** docs/PHASE15_LLM_LATENCY.md 3절, 4절 */
export function IntentflowLatencyChart() {
  return (
    <MeasureComparisonChart
      title="출력을 줄이자 빨라지고, 동시 요청의 답변도 늘었다"
      series={[
        { label: "이전 프롬프트", color: STAGE_1 },
        { label: "새 프롬프트 (reply_text 생략)", color: STAGE_3 },
      ]}
      panels={[
        {
          title: "LLM 호출 지연 (ms, 낮을수록 좋음)",
          unit: "ms",
          max: 800,
          rows: [{ label: "p50", values: [[735, 736], [431, 433]] }],
        },
        {
          title: "LLM 답변을 받은 요청 (72건 중, 높을수록 좋음)",
          unit: "건",
          max: 72,
          rows: [
            { label: "동시 1요청", values: [71, 67] },
            { label: "동시 2요청", values: [35, 56] },
            { label: "동시 3요청", values: [23, 37] },
            { label: "동시 4요청", values: [17, 27] },
          ],
        },
        {
          title: "평가 세트 정답 (305건 중, 높을수록 좋음)",
          unit: "건",
          max: 305,
          rows: [{ label: "여섯 세트 합계", values: [[270, 273], [277, 282]] }],
        },
      ]}
      note="qwen2.5:3b-instruct Q4_K_M, Apple M1 Pro 16GiB 한 대. p50과 정답은 여섯 세트 305건(LLM 호출 242건)을 이전 2회, 새 3회 잰 값이고 정답은 시간 제한 없이 채점했다. 답변 건수는 실제 임베딩·Weaviate를 붙인 24건 × 3회의 합계이며 동시 호출 제한은 껐다. 동시 1요청의 새 프롬프트는 다시 쟀을 때(제한 2) 71건이었다."
    />
  );
}
