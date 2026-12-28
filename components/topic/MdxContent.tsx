import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

interface MdxContentProps {
  source: string;
  components?: MDXRemoteProps["components"];
}

export default function MdxContent({ source, components }: MdxContentProps) {
  return (
    <div className="prose max-w-none">
      <MDXRemote
        source={source}
        components={components}
        // "1~2건 → 0~1건" 같은 범위 표기가 취소선이 되지 않게 ~~만 취소선으로 본다
        options={{
          mdxOptions: { remarkPlugins: [[remarkGfm, { singleTilde: false }]] },
        }}
      />
    </div>
  );
}
