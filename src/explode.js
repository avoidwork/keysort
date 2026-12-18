/**
 * Splits a string on a separator.
 *
 * @param {string} obj The string to split
 * @param {string} [arg=","] The separator
 * @returns {string[]} The split parts
 */
export function explode(obj, arg = ",") {
	return obj.trim().split(new RegExp(`\\s*${arg}\\s*`));
}
