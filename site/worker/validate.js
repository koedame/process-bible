import { echo } from './echo.js';

export class ToolInputError extends Error {}

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const CHECKS = {
  object(rule, value, name) {
    if (!isObject(value)) throw new ToolInputError(`${name ? `"${name}"` : 'arguments'} must be an object`);
    const inside = (key) => (name ? `${name}.${key}` : key);
    for (const key of Object.keys(value)) {
      if (!Object.hasOwn(rule.properties, key)) {
        throw new ToolInputError(`unknown argument "${inside(echo(key))}"; the arguments are: ${Object.keys(rule.properties).join(', ')}`);
      }
    }
    for (const key of rule.required ?? []) {
      if (!Object.hasOwn(value, key)) throw new ToolInputError(`"${inside(key)}" is required`);
    }
    for (const [key, entry] of Object.entries(value)) check(rule.properties[key], entry, inside(key));
  },
  string(rule, value, name) {
    if (typeof value !== 'string') throw new ToolInputError(`"${name}" must be a string`);
    if (rule.enum && !rule.enum.includes(value)) throw new ToolInputError(`"${name}" is "${echo(value)}"; it must be one of: ${rule.enum.join(', ')}`);
    const length = [...value].length;
    const { minLength = 0, maxLength = Infinity } = rule;
    if (length < minLength || length > maxLength) throw new ToolInputError(`"${name}" is ${length} characters long; it must be ${minLength} to ${maxLength}`);
    if (rule.pattern && !new RegExp(rule.pattern, 'u').test(value)) throw new ToolInputError(`"${name}" holds control characters or has an unexpected form`);
  },
  integer(rule, value, name) {
    if (!Number.isInteger(value) || value < rule.minimum || value > rule.maximum) {
      throw new ToolInputError(`"${name}" must be a whole number from ${rule.minimum} to ${rule.maximum}`);
    }
  },
  array(rule, value, name) {
    if (!Array.isArray(value)) throw new ToolInputError(`"${name}" must be a list`);
    const { minItems = 0, maxItems = Infinity } = rule;
    if (value.length < minItems || value.length > maxItems) {
      throw new ToolInputError(`"${name}" has ${value.length} entries; it takes ${minItems} to ${maxItems}`);
    }
    value.forEach((entry, i) => check(rule.items, entry, `${name}[${i}]`));
    if (rule.uniqueItems && new Set(value).size !== value.length) throw new ToolInputError(`"${name}" lists the same entry twice`);
  },
};

function check(rule, value, name) {
  CHECKS[rule.type](rule, value, name);
}

export function validateArguments(schema, args = {}) {
  check(schema, args, '');
  return args;
}
