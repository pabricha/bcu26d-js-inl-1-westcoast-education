const readFromStorage = (label, startArray) => {
  const savedText = localStorage.getItem(label);

  if (savedText === null) {
    return startArray;
  } else {
    return JSON.parse(savedText);
  }
};
