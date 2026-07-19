type CodeBlockProps = {
  code: string;
  language?: string;
};

export function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  return (
    <pre className="code-block" data-lang={language}>
      <code>{code.trim()}</code>
    </pre>
  );
}
