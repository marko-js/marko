// tags/gate.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_p__OR__flag = /*@__PURE__*/ _or_setup("__tests__/tags/gate.marko/setup/input_p+flag#1", 7, ($scope) => _text($scope["#text/0"], $scope.input_p + $scope.flag));
const $flag = /*@__PURE__*/ _const("flag", $input_p__OR__flag);
const $input_on__$global_flag = /*@__PURE__*/ _fill_global("__tests__/tags/gate.marko/global/$global_flag#0", /*@__PURE__*/ _global_or(4, ($scope) => $flag($scope, $scope.input_on && _debug_global_read($scope.$global, "flag"))), "flag");
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__$global_flag);
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__OR__flag);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_p($scope, input.p);
};
var gate_default = /*@__PURE__*/ _template("__tests__/tags/gate.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>more</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/2", ($scope) => $input_p($scope["#childScope/1"], $scope.p)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, $scope.p + "k");
}));
function $setup($scope) {
	$input_on($scope["#childScope/1"], true);
	$p($scope, "k");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
