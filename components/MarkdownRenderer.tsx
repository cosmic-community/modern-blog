interface MarkdownRendererProps {
  content: string
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple markdown to HTML converter for basic formatting
  const formatContent = (text: string) => {
    return text
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      
      // Bold
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      
      // Italic
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      
      // Links
      .replace(/\[([^\]]*)\]\(([^\)]*)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      
      // Line breaks
      .replace(/\n\n/gim, '</p><p>')
      .replace(/\n/gim, '<br>')
      
      // Lists
      .replace(/^\- (.*$)/gim, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>')
      
      // Wrap in paragraphs
      .replace(/^(?!<h|<ul|<li)(.+)$/gim, '<p>$1</p>')
  }

  const formattedContent = formatContent(content)

  return (
    <div 
      className="prose-custom"
      dangerouslySetInnerHTML={{ __html: formattedContent }}
    />
  )
}