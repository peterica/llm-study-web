import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import {
  IntentflowBlindSetChart,
  IntentflowCiChart,
  IntentflowLatencyChart,
  IntentflowModelChart,
  IntentflowUnconfirmedChart,
} from "./IntentflowCharts";

/** 케이스 스터디 MDX에서 쓸 수 있는 컴포넌트. MDX의 {} 표현식은 제거되므로 props 없이 쓴다. */
export const caseStudyMdxComponents: MDXRemoteProps["components"] = {
  IntentflowBlindSetChart,
  IntentflowCiChart,
  IntentflowLatencyChart,
  IntentflowModelChart,
  IntentflowUnconfirmedChart,
};
