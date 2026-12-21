// tags/greet/index.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup__$global_locale = /*@__PURE__*/ _fill_global("__tests__/tags/greet/index.marko/global/$global_locale#0", ($scope) => _text($scope["#text/0"], $scope.$global.locale), "locale");
const $setup$1 = $setup__$global_locale;
const $double = /*@__PURE__*/ _const("double", ($scope) => _return($scope, $scope.double));
const $input_n = ($scope, input_n) => $double($scope, input_n * 2);
const $input = ($scope, input) => $input_n($scope, input.n);
var greet_default = /*@__PURE__*/ _template("__tests__/tags/greet/index.marko", $template$1, "D l", /*@__PURE__*/ _debug_return_setup($setup$1), $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<p> </p><button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}&D l l`)("D l");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/4", ($scope) => $input_n($scope["#childScope/0"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/3"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $d);
	$count($scope, 1);
	$setup__script($scope);
}
const $d = _var_resume("__tests__/template.marko/var/d#0", ($scope, d) => _text($scope["#text/2"], d));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
