// Registry for C++ solutions and C++ "Build the code" trap snippets across all 298 problems.
export const CPP = {};
export const CPP_TRAPS = {};

export function addCpp(solutions, traps = {}) {
  for (const [k, v] of Object.entries(solutions)) {
    CPP[k] = v.replace(/^\n/, '').replace(/\s+$/, '');
  }
  for (const [k, v] of Object.entries(traps)) {
    CPP_TRAPS[k] = v;
  }
}
