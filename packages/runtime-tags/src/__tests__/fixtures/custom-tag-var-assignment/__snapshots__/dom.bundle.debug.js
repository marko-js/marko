// tags/counter.marko
const $template$1 = "<button class=inc-child> </button>";
const $walks$1 = " D l";
const $x = /*@__PURE__*/ _let("x/2", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	_return($scope, $scope.x);
});
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup$1($scope) {
	_return_change($scope, $valueChange($scope));
	$x($scope, 1);
	$setup__script$1($scope);
}
const $valueChange = ($scope) => (_new_x) => $x($scope, _new_x);
_resumed["__tests__/tags/counter.marko/fn/$valueChange#0"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=inc-parent> </button><button class=reset>reset</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}& D l b`)($walks$1);
const $count = _var_resume("__tests__/template.marko/var/count#0", /*@__PURE__*/ _const("count", ($scope) => _text($scope["#text/3"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		_var_change($scope["#childScope/0"], +$scope.count + 1, "count");
	});
	_on($scope["#button/4"], "click", function() {
		_var_change($scope["#childScope/0"], 0, "count");
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $count);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
