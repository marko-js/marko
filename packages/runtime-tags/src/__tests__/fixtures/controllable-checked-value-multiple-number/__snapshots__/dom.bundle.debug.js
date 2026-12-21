// template.marko
const $template = "<input type=checkbox><input type=checkbox><input type=checkbox><span> </span><button>Reset</button>";
const $walks = " b b bD l b";
const $checked = /*@__PURE__*/ _let("checked/5", ($scope) => {
	_attr_input_checkedValue($scope, "#input/0", $scope.checked, $checkedValueChange($scope), 0);
	_attr_input_checkedValue($scope, "#input/1", $scope.checked, $checkedValueChange2($scope), "1");
	_attr_input_checkedValue($scope, "#input/2", $scope.checked, $checkedValueChange3($scope), 2);
	_text($scope["#text/3"], $scope.checked);
});
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => {
	_attr_input_checkedValue_script($scope, "#input/0");
	_attr_input_checkedValue_script($scope, "#input/1");
	_attr_input_checkedValue_script($scope, "#input/2");
	_on($scope["#button/4"], "click", function() {
		$checked($scope, [1]);
	});
});
function $setup($scope) {
	$checked($scope, [1]);
	$setup__script($scope);
}
const $checkedValueChange3 = ($scope) => function(v) {
	$checked($scope, v.map((it) => Number(it)));
};
const $checkedValueChange2 = ($scope) => function(v) {
	$checked($scope, v.map((it) => Number(it)));
};
const $checkedValueChange = ($scope) => function(v) {
	$checked($scope, v.map((it) => Number(it)));
};
_resumed["__tests__/template.marko/fn/$checkedValueChange3#2"] = $checkedValueChange3;
_resumed["__tests__/template.marko/fn/$checkedValueChange2#1"] = $checkedValueChange2;
_resumed["__tests__/template.marko/fn/$checkedValueChange#0"] = $checkedValueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
