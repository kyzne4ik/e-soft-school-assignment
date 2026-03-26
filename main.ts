const isValid = (s: string): boolean => {
  const chars: Record<string, string> = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  const stack: string[] = [];

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (char && chars[char]) {
      if (stack.length === 0) {
        return false;
      }
      
      const top = stack.pop();
      if (top !== chars[char]) {
        return false;
      }
      
    } else if (char) {
      stack.push(char);
    }
  }

  return stack.length === 0;
};

console.log(isValid("()")); // true
console.log(isValid("()[]{}")); // true
console.log(isValid("(]")); // false
console.log(isValid("([)]")); // false
console.log(isValid("{[]}")); // true
