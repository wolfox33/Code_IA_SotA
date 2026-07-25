export function parseFrontmatter(content) {
  const normalizedContent = content.replace(/\r\n/g, "\n");

  if (!normalizedContent.startsWith("---\n")) {
    return null;
  }

  const endIndex = normalizedContent.indexOf("\n---", 4);

  if (endIndex === -1) {
    return null;
  }

  const raw = normalizedContent.slice(4, endIndex).trim();
  const data = {};
  const lines = raw.split("\n");
  const stack = [{ indent: -1, value: data }];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith("#")) {
      continue;
    }

    const indent = line.length - line.trimStart().length;

    while (stack.length > 1 && indent <= stack.at(-1).indent) {
      stack.pop();
    }

    const parent = stack.at(-1).value;
    const listMatch = trimmedLine.match(/^-\s+(.*)$/);

    if (listMatch && Array.isArray(parent)) {
      parent.push(parseFrontmatterScalar(listMatch[1]));
      continue;
    }

    const match = trimmedLine.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);

    if (!match || Array.isArray(parent)) {
      continue;
    }

    const [, key, rawValue] = match;

    if (rawValue) {
      parent[key] = parseFrontmatterScalar(rawValue);
      continue;
    }

    let nextIndex = index + 1;

    while (
      nextIndex < lines.length &&
      (!lines[nextIndex].trim() || lines[nextIndex].trimStart().startsWith("#"))
    ) {
      nextIndex += 1;
    }

    const nextLine = lines[nextIndex];
    const nextIndent = nextLine
      ? nextLine.length - nextLine.trimStart().length
      : -1;
    const value =
      nextLine &&
      nextIndent > indent &&
      nextLine.trimStart().startsWith("- ")
        ? []
        : {};

    parent[key] = value;
    stack.push({ indent, value });
  }

  return {
    data,
    body: normalizedContent.slice(endIndex + 5).trim()
  };
}

function parseFrontmatterScalar(value) {
  const trimmedValue = value.trim();
  const firstCharacter = trimmedValue[0];
  const lastCharacter = trimmedValue.at(-1);

  if (
    trimmedValue.length >= 2 &&
    (firstCharacter === '"' || firstCharacter === "'") &&
    firstCharacter === lastCharacter
  ) {
    return trimmedValue.slice(1, -1);
  }

  return trimmedValue;
}
