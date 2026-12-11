module.exports = [
  {ignores: ['build/']},
  ...require('gts'),
  {rules: {'spaced-comment': 'warn'}},
];
