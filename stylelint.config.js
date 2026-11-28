export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    // Prompt mirrors Bootstrap's naming (e.g. $nav-server-badge-group-bg), keyframes and aligned variables
    'keyframes-name-pattern': null,
    'scss/dollar-variable-pattern': null,
    'scss/at-mixin-pattern': null,
    'scss/dollar-variable-colon-space-after': 'at-least-one-space',
    'scss/dollar-variable-empty-line-before': null,
    // Bootstrap 5 itself still requires @import and its global functions
    'scss/load-no-partial-leading-underscore': null,
    'scss/no-global-function-names': null,
    // Merging :not() selectors would lower their specificity
    'selector-not-notation': 'simple',
    // Keep Bootstrap's rgba() notation and font family names as written
    'color-function-notation': 'legacy',
    'color-function-alias-notation': null,
    'alpha-value-notation': 'number',
    'value-keyword-case': ['lower', { ignoreProperties: ['font-family', '/^\\$font-/'] }],
  },
}
