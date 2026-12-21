// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_n($scope["#childScope/0"], 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/panel.marko
const $template = "<button>set</button><span> </span>";
const $walks = " bD l";
const $count__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/count+value#3", 8, ($scope) => _text($scope["#text/1"], $scope.count + $scope.value));
const $count = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/6", $count__OR__value));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, 5);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
const $value = /*@__PURE__*/ _const("value", $count__OR__value);
const $input_n__$global_n = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko/global/$global_n#1", /*@__PURE__*/ _global_or(5, ($scope) => $value($scope, $scope.input_n + _debug_global_read($scope.$global, "n"))), "n");
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__$global_n);
const $input = ($scope, input) => $input_n($scope, input.n);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
