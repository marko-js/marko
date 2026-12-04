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
const $text = _let(23, ($scope) => {
	_attr_input_value($scope, "d", $scope.x, $valueChange($scope));
	_text($scope.j, $scope.x);
});
const $agree = _let(24, ($scope) => {
	_attr_input_checked($scope, "e", $scope.y, $checkedChange($scope));
	_text($scope.k, $scope.y);
});
const $size__OR__$checkedValueChange = /*@__PURE__*/ _or(27, ($scope) => {
	_attr_input_checkedValue($scope, "f", $scope.z, $scope.a0, "s");
	_attr_input_checkedValue($scope, "g", $scope.z, $scope.a0, "m");
}, "a6");
const $size = _let(25, ($scope) => {
	_text($scope.l, $scope.z);
	$size__OR__$checkedValueChange($scope);
});
const $setup__script = _script("a5", ($scope) => {
	_attr_input_value_script($scope, "d");
	_attr_input_checked_script($scope, "e");
	_attr_input_checkedValue_script($scope, "f");
	_attr_input_checkedValue_script($scope, "g");
	_attr_select_value_script($scope, "h");
	_attr_input_value_script($scope, "i");
});
const $color = _let(28, ($scope) => {
	_attr_select_value($scope, "h", $scope.a2, $valueChange2($scope));
	_text($scope.m, $scope.a2);
});
const $note = /*@__PURE__*/ _fill_draft("a7", 29, ($scope) => {
	_attr_input_value($scope, "i", $scope.a3, $valueChange3($scope));
	_text($scope.n, $scope.a3);
});
const $valueChange = ($scope) => (_new_text) => $text($scope, _new_text);
const $checkedChange = ($scope) => (_new_agree) => $agree($scope, _new_agree);
const $checkedValueChange2 = ($scope) => (_new_size) => $size($scope, _new_size);
const $valueChange2 = ($scope) => (_new_color) => $color($scope, _new_color);
const $valueChange3 = ($scope) => (_new_note) => $note($scope, _new_note);
_resumed.a1 = $valueChange;
_resumed.a2 = $checkedChange;
_resumed.a0 = $checkedValueChange2;
_resumed.a3 = $valueChange2;
_resumed.a4 = $valueChange3;
