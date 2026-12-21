// template.marko
const $template = "<form><input type=radio name=p><input type=radio name=p><input type=radio name=p><button type=reset>reset</button></form><span>v=<!></span>";
const $walks = "D b b lDb%l";
const $checkedValue__OR__$checkedValueChange = /*@__PURE__*/ _or(6, ($scope) => {
	_attr_input_checkedValue($scope, "#input/0", $scope.checkedValue, $scope.$checkedValueChange, "a");
	_attr_input_checkedValue($scope, "#input/1", $scope.checkedValue, $scope.$checkedValueChange, "b");
	_attr_input_checkedValue($scope, "#input/2", $scope.checkedValue, $scope.$checkedValueChange, "c");
});
const $checkedValue = /*@__PURE__*/ _let("checkedValue/4", ($scope) => {
	_text($scope["#text/3"], $scope.checkedValue);
	$checkedValue__OR__$checkedValueChange($scope);
});
const $checkedValueChange3 = /*@__PURE__*/ _const("$checkedValueChange", $checkedValue__OR__$checkedValueChange);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_attr_input_checkedValue_script($scope, "#input/0");
	_attr_input_checkedValue_script($scope, "#input/1");
	_attr_input_checkedValue_script($scope, "#input/2");
});
function $setup($scope) {
	$checkedValue($scope, "b");
	$checkedValueChange3($scope, $checkedValueChange2($scope));
	$setup__script($scope);
}
const $checkedValueChange2 = ($scope) => (_new_checkedValue) => $checkedValue($scope, _new_checkedValue);
_resumed["__tests__/template.marko/fn/$checkedValueChange2#0"] = $checkedValueChange2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
