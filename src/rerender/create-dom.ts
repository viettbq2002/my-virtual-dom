const mount = (node: HTMLElement | Text, container: HTMLElement) => {
  container.replaceWith(node);
  return node;
};

export default mount;
