// utils/apiTimeout.js
export const createTimeoutController = () => {
  let timeoutId = null;
  let isAborted = false;

  return {
    start: (timeoutMs, onTimeout) => {
      timeoutId = setTimeout(() => {
        isAborted = true;
        onTimeout();
      }, timeoutMs);
    },
    clear: () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },
    isAborted: () => isAborted,
    abort: () => {
      isAborted = true;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    }
  };
};