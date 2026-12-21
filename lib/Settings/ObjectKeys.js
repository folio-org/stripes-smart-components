const OMITTED_KEYS = ['createdDate', 'updatedDate', 'metadata', 'customFields'];

// Renders the keys of an object as nested lists, one level of indent per level of depth.
// Arrays are unwound through their first element.
const ObjectKeys = ({ value }) => {
  const obj = Array.isArray(value) ? value[0] : value;
  if (!obj || typeof obj !== 'object') return null;

  const keys = Object.keys(obj).filter(k => !OMITTED_KEYS.includes(k)).sort((a, b) => a.localeCompare(b));
  if (!keys.length) return null;

  return (
    <ul>
      {keys.map(k => (
        <li key={k}>
          {k}
          <ObjectKeys value={obj[k]} />
        </li>
      ))}
    </ul>
  );
};

export default ObjectKeys;
