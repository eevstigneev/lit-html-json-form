import {directive, AttributePart, Part} from "lit-html";

const getRef = directive(ref => (part:Part) => {
  if (!(part instanceof AttributePart)) {
    throw new Error('ref directive can only be used as an attribute');
  }
  ref.current = part.committer.element;
});

export { getRef };
