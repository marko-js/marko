// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $setup = ($_) => {};
const $x__$global_flag = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_flag#0", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/0"], $scope.x + _debug_global_read($scope.$global, "flag"))), "flag");
const $x = _fill_resume("__tests__/template.marko/fill/x#1", /*@__PURE__*/ _fill_let("x/4", $x__$global_flag));
const $input_a = $x;
const $input = ($scope, input) => $input_a($scope, input.a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", 0, $input);
