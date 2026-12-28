// Posts are plain text. Blank lines split paragraphs, ``` fences make code
// blocks and `backticks` make inline code. Everything is rendered as text.
const inlineCode = (text) =>
  text
    .split(/`([^`\n]+)`/)
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

const PostBody = ({ content = "" }) => {
  const parts = content.replace(/\r\n/g, "\n").split(/```[^\n]*\n([\s\S]*?)```/);

  return (
    <div className="post-body">
      {parts.map((part, i) => {
        if (i % 2) {
          return (
            <pre key={i} tabIndex="0">
              <code>{part.trimEnd()}</code>
            </pre>
          );
        }
        return part
          .split(/\n\s*\n/)
          .filter((paragraph) => paragraph.trim())
          .map((paragraph, j) => (
            <p key={`${i}-${j}`}>{inlineCode(paragraph.trim())}</p>
          ));
      })}
    </div>
  );
};

export default PostBody;
