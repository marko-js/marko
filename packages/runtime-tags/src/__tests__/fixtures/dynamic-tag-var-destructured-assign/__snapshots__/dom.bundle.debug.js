// tags/a.marko
const $template$2 = "<span>a:<!></span>";
const $walks$2 = "Db%l";
const $value$2 = /*@__PURE__*/ _let("value/1", ($scope) => {
	_return($scope, {
		value: $scope.value,
		valueChange: $_return$1($scope)
	});
	_text($scope["#text/0"], $scope.value);
});
function $setup$2($scope) {
	$value$2($scope, 1);
}
const $_return$1 = ($scope) => function(v) {
	$value$2($scope, v);
};
_resumed["__tests__/tags/a.marko/fn/$_return#0"] = $_return$1;
var a_default = /*@__PURE__*/ _template("__tests__/tags/a.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2));

// tags/b.marko
const $template$1 = "<span>b:<!></span>";
const $walks$1 = "Db%l";
const $value$1 = /*@__PURE__*/ _let("value/1", ($scope) => {
	_return($scope, {
		value: $scope.value,
		valueChange: $_return($scope)
	});
	_text($scope["#text/0"], $scope.value);
});
function $setup$1($scope) {
	$value$1($scope, 10);
}
const $_return = ($scope) => function(v) {
	$value$1($scope, v);
};
_resumed["__tests__/tags/b.marko/fn/$_return#0"] = $_return;
var b_default = /*@__PURE__*/ _template("__tests__/tags/b.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b1b D l";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $pattern2);
const $pattern2 = _var_resume("__tests__/template.marko/var/$pattern#0", ($scope, $pattern) => {
	$value($scope, $pattern.value);
	$valueChange2($scope, $pattern.valueChange);
});
const $value = /*@__PURE__*/ _const("value", ($scope) => _text($scope["#text/3"], $scope.value));
const $valueChange2__script = _script("__tests__/template.marko/effect/$valueChange#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.$valueChange(+$scope.value + 1);
}));
const $valueChange2 = /*@__PURE__*/ _const("$valueChange", $valueChange2__script);
const $input_a = ($scope, input_a) => $dynamicTag($scope, input_a ? a_default : b_default);
const $input = ($scope, input) => $input_a($scope, input.a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
