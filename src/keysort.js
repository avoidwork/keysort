import { explode } from "./explode.js";
import { DESC, EMPTY, SPACE, SPACE_DESC } from "./constants.js";

/**
 * Gets a value from an object using a dot or bracket notation key.
 *
 * @param {Object} obj The object to access
 * @param {string} key The key (dot or bracket notation)
 * @returns {*} The value at the key, or undefined
 */
const get = (obj, key) => {
	const segments = [...key.matchAll(/([^.[\]]+)|\[['"]([^'"]+)['"]\]/g)].map((m) => m[1] ?? m[2]);

	return segments.reduce((acc, part) => acc?.[part], obj);
};

/**
 * Sorts an Array of Objects with SQL ORDER BY clause syntax.
 *
 * @param {Array} [obj=[]] The array of objects to sort
 * @param {string} [query=""] The SQL ORDER BY clause query string
 * @param {boolean} [toSorted=false] Whether to return a new sorted array (true) or sort in place (false)
 * @returns {Array} The sorted array
 */
export function keysort(obj = [], query = "", toSorted = false) {
	const queries = explode(query.replace(/\s*asc/gi, EMPTY).replace(/\s*desc/gi, SPACE_DESC)).map(
		(i) => i.split(SPACE),
	);

	const comparator = (a, b) => {
		for (const [key, modifier] of queries) {
			const y = modifier === DESC ? 1 : -1,
				x = -y,
				av = get(a, key),
				bv = get(b, key);

			if (av !== undefined && bv !== undefined) {
				if (av < bv) return y;
				if (av > bv) return x;
			} else {
				if (av !== undefined) return y;
				if (bv !== undefined) return x;
			}
		}

		return 0;
	};

	return obj[toSorted ? "toSorted" : "sort"](comparator);
}
