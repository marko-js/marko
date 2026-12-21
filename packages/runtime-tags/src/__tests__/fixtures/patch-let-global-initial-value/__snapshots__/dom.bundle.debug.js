// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_start($scope["#childScope/0"], 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/6", ($scope) => _text($scope["#text/1"], $scope.count)));
const $input_start__$global_data = /*@__PURE__*/ _fill_global(/*@__PURE__*/ _global_path("__tests__/tags/counter.marko/global/$global_data#1"), /*@__PURE__*/ _global_or(5, ($scope) => $count($scope, _debug_global_read($scope.$global, "data").count + $scope.input_start)), "data", "count", 0);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__$global_data);
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_start($scope, input.start);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template, $walks, $setup, $input);
