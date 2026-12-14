// tags/text-field.marko
const $setup__script$2 = _script("c0", ($scope) => _attr_input_value_script($scope, "a"));

// tags/choice-fields.marko
const $setup__script$1 = _script("b0", ($scope) => {
	_attr_input_checked_script($scope, "a");
	_attr_input_checkedValue_script($scope, "b");
	_attr_input_checkedValue_script($scope, "c");
	_attr_select_value_script($scope, "d");
});

// template.marko
const $text = /*@__PURE__*/ _let(20, ($scope) => {
	_attr_input_value($scope, "d", $scope.u, $valueChange($scope));
	_text($scope.i, $scope.u);
});
const $agree = /*@__PURE__*/ _let(21, ($scope) => {
	_attr_input_checked($scope, "e", $scope.v, $checkedChange($scope));
	_text($scope.j, $scope.v);
});
const $size__OR__$checkedValueChange = /*@__PURE__*/ _or(24, ($scope) => {
	_attr_input_checkedValue($scope, "f", $scope.w, $scope.x, "s");
	_attr_input_checkedValue($scope, "g", $scope.w, $scope.x, "m");
});
const $size = /*@__PURE__*/ _let(22, ($scope) => {
	_text($scope.k, $scope.w);
	$size__OR__$checkedValueChange($scope);
});
const $setup__script = _script("a4", ($scope) => {
	_attr_input_value_script($scope, "d");
	_attr_input_checked_script($scope, "e");
	_attr_input_checkedValue_script($scope, "f");
	_attr_input_checkedValue_script($scope, "g");
	_attr_select_value_script($scope, "h");
});
const $color = /*@__PURE__*/ _let(25, ($scope) => {
	_attr_select_value($scope, "h", $scope.z, $valueChange2($scope));
	_text($scope.l, $scope.z);
});
const $valueChange = ($scope) => (_new_text) => $text($scope, _new_text);
const $checkedChange = ($scope) => (_new_agree) => $agree($scope, _new_agree);
const $checkedValueChange2 = ($scope) => (_new_size) => $size($scope, _new_size);
const $valueChange2 = ($scope) => (_new_color) => $color($scope, _new_color);
_resumed.a1 = $valueChange;
_resumed.a2 = $checkedChange;
_resumed.a0 = $checkedValueChange2;
_resumed.a3 = $valueChange2;
