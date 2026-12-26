interface Props {
  entryId: string;
  label: string;
  children: string;
}

// Helper function to create clickable links
function renderLinks(notes: string): (string | React.JSX.Element)[] | null {
  if (!notes) return null;
  const regex = /(https?:\/\/[^\s]+)/g;
  // (): capturing group ensures that the link is not deleted like a normal separator
  return notes.split(regex).map((part, idx) => {
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a key={idx} href={part} target="_blank" rel="noopener noreferrer">
          {part}
        </a>
      );
    }
    return part; // just return the string if its not a link
  });
}

function Accordion({ entryId, label, children }: Props) {
  return (
    <>
      <div className="accordion" id="accordion">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#accordion-${entryId}`}
              aria-expanded="false"
              aria-controls={`accordion-${entryId}`}
            >
              {label}
            </button>
          </h2>
          <div
            id={`accordion-${entryId}`}
            className="accordion-collapse collapse"
          >
            <pre className="accordion-body" style={{ fontFamily: "inherit" }}>
              {renderLinks(children)}
            </pre>
          </div>
        </div>
      </div>
    </>
  );
}

export default Accordion;
