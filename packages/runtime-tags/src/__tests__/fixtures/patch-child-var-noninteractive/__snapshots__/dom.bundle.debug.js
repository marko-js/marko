// tags/kid.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $c = /*@__PURE__*/ _fill("__tests__/tags/kid.marko/fill/c#1", /*@__PURE__*/ _fill_let("c/2", ($scope) => {
	_text($scope["#text/1"], $scope.c);
	_return($scope, $scope.c);
}));
const $setup__script = _script("__tests__/tags/kid.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, +$scope.c + 1);
}));
function $setup$1($scope) {
	$c($scope, 1);
	$setup__script($scope);
}
var kid_default = /*@__PURE__*/ _template("__tests__/tags/kid.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)($walks$1);
const $x = _var_resume("__tests__/template.marko/var/x#0", ($scope, x) => _text($scope["#text/2"], x));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $x);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
