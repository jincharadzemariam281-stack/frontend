import './ChatMessage.css';

function renderInlineFormatting(text, keyPrefix) {
  const parts = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${index}`}>{token.slice(2, -2)}</strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code key={`${keyPrefix}-c-${index}`} className="chat-inline-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = match.index + token.length;
    index += 1;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

function FormattedResponse({ content }) {
  const blocks = [];
  const lines = content.split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push(
        <pre key={`code-${blocks.length}`} className="chat-code-block">
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <h4 key={`h-${blocks.length}`} className="chat-heading">
          {renderInlineFormatting(headingMatch[2], `h-${blocks.length}`)}
        </h4>
      );
      i += 1;
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*[-*]\s+/, '');
        items.push(
          <li key={`ul-${blocks.length}-${items.length}`}>
            {renderInlineFormatting(itemText, `ul-${blocks.length}-${items.length}`)}
          </li>
        );
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="chat-list">
          {items}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*\d+\.\s+/, '');
        items.push(
          <li key={`ol-${blocks.length}-${items.length}`}>
            {renderInlineFormatting(itemText, `ol-${blocks.length}-${items.length}`)}
          </li>
        );
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${blocks.length}`} className="chat-list chat-list--ordered">
          {items}
        </ol>
      );
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // Paragraph
    const paragraphLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paragraphLines.push(lines[i]);
      i += 1;
    }

    blocks.push(
      <p key={`p-${blocks.length}`} className="chat-paragraph">
        {renderInlineFormatting(paragraphLines.join(' '), `p-${blocks.length}`)}
      </p>
    );
  }

  return <div className="chat-formatted">{blocks}</div>;
}

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`chat-message ${isUser ? 'chat-message--user' : 'chat-message--assistant'}`}>
      <div className="chat-message__meta">
        <span className="chat-message__author">{isUser ? 'You' : 'SYNAPSE AI'}</span>
        {!isUser && message.level && message.style && (
          <span className="chat-message__badge">
            {message.level} · {message.style}
          </span>
        )}
      </div>

      <div className="chat-message__bubble">
        {isUser ? (
          <p className="chat-paragraph">{message.text}</p>
        ) : (
          <FormattedResponse content={message.text} />
        )}
      </div>
    </div>
  );
}
