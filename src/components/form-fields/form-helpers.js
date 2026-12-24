export const normalizeArrayValue = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const normalizeOptions = (options) =>
  (Array.isArray(options) ? options : []).map((opt) =>
    typeof opt === "string"
      ? { value: opt, label: opt }
      : {
          ...opt,
          value: opt.value !== undefined ? opt.value : opt.key,
          label:
            opt.label !== undefined
              ? opt.label
              : String(opt.value ?? opt.key ?? ""),
        }
  );

export const toNumericValue = (value) => {
  if (value === undefined || value === null || value === "") return undefined;
  const num = Number(value);
  return Number.isNaN(num) ? undefined : num;
};

const toRegExp = (pattern) => {
  if (pattern instanceof RegExp) return pattern;
  if (typeof pattern !== "string" || !pattern) return undefined;
  try {
    const slashMatch = pattern.match(/^\/(.+)\/([gimsuy]*)$/);
    if (slashMatch) {
      return new RegExp(slashMatch[1], slashMatch[2]);
    }
    return new RegExp(pattern);
  } catch {
    return undefined;
  }
};

export const normalizeValidationRules = (validation) => {
  if (!validation || typeof validation !== "object") return validation;
  const next = { ...validation };
  if (next.pattern && typeof next.pattern === "object") {
    const regex = toRegExp(next.pattern.value);
    if (regex) {
      next.pattern = { ...next.pattern, value: regex };
    } else {
      delete next.pattern;
    }
  } else if (typeof next.pattern === "string") {
    const regex = toRegExp(next.pattern);
    if (regex) {
      next.pattern = regex;
    } else {
      delete next.pattern;
    }
  }
  return next;
};
