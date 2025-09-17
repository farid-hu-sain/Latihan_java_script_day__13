export default function buatCounter() {
  let count = 0;
  return function () {
    return ++count;
  };
}

export const PREFIX = "CNT";
export const START_NUMBER = 0;
