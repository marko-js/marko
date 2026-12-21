// tags/g-badge/index.marko
const $template$1 = "<p><!> <!></p>";
const $walks$1 = "D%c%l";
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value);
const $setup__$global_flag = /*@__PURE__*/ _fill_global("__tests__/tags/g-badge/index.marko/global/$global_flag#0", ($scope) => _text($scope["#text/1"], $scope.$global.flag), "flag");
const $setup$1 = $setup__$global_flag;
const $input = ($scope, input) => $input_value($scope, input.value);
var g_badge_default = /*@__PURE__*/ _template("__tests__/tags/g-badge/index.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)($walks$1);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/2", ($scope) => $input_value($scope["#childScope/0"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
