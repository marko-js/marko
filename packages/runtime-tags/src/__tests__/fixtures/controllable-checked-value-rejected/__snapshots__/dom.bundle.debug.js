// template.marko
const $template = "<input type=radio name=pick><input type=radio name=pick><span> </span>";
const $walks = " b bD l";
const $picked = /*@__PURE__*/ _let("picked/3", ($scope) => {
	_attr_input_checkedValue($scope, "#input/0", $scope.picked, $checkedValueChange, "a");
	_attr_input_checkedValue($scope, "#input/1", $scope.picked, $checkedValueChange2, "b");
	_text($scope["#text/2"], $scope.picked);
});
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => {
	_attr_input_checkedValue_script($scope, "#input/0");
	_attr_input_checkedValue_script($scope, "#input/1");
});
function $setup($scope) {
	$picked($scope, "a");
	$setup__script($scope);
}
function $checkedValueChange2() {}
function $checkedValueChange() {}
_resumed["__tests__/template.marko/fn/$checkedValueChange2#1"] = $checkedValueChange2;
_resumed["__tests__/template.marko/fn/$checkedValueChange#0"] = $checkedValueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
