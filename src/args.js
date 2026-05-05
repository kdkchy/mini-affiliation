function parseArg(arg) {
  const equalIndex = arg.indexOf("=");

  if (equalIndex === -1) {
    return null;
  }

  return {
    key: arg.slice(0, equalIndex),
    value: arg.slice(equalIndex + 1)
  };
}

function parseArgs(args) {
  return args.reduce((parsed, arg) => {
    const item = parseArg(arg);

    if (!item) {
      return parsed;
    }

    return {
      ...parsed,
      [item.key]: item.value
    };
  }, {});
}

module.exports = {
  parseArgs
};
