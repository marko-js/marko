// template.marko
const $for_content__size__OR__value = /*@__PURE__*/ _or_setup("a7", 3, ($scope) => _attr_input_checkedValue($scope, "a", $scope._.n, $checkedValueChange($scope), $scope.c));
const $for_content__size = /*@__PURE__*/ _for_closure(2, $for_content__size__OR__value, 14);
const $for_content__setup__script = _script("a4", ($scope) => _attr_input_checkedValue_script($scope, "a"));
const $on = _let(11, ($scope) => {
	_attr_input_checked($scope, "a", $scope.l, $checkedChange($scope));
	_text($scope.d, String($scope.l));
});
const $sort = _let(12, ($scope) => {
	_attr_select_value($scope, "b", $scope.m, $valueChange($scope));
	_text($scope.e, $scope.m);
});
const $size = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(13, ($scope) => {
	_text($scope.f, $scope.n);
	$for_content__size($scope);
}));
const $setup__script = _script("a3", ($scope) => {
	_attr_input_checked_script($scope, "a");
	_attr_select_value_script($scope, "b");
});
const $checkedValueChange = ($scope) => (_new_size) => $size($scope._, _new_size);
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_sort) => $sort($scope, _new_sort);
_resumed.a2 = $checkedValueChange;
_resumed.a0 = $checkedChange;
_resumed.a1 = $valueChange;
