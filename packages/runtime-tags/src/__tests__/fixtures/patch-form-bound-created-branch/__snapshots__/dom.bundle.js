// template.marko
const $if_content__detail = _let(4, ($scope) => {
	_attr_input_value($scope, "a", $scope.e, $valueChange3($scope));
	_text($scope.c, $scope.e);
});
const $if_content__setup__script = _script("a3", ($scope) => {
	_attr_input_value_script($scope, "a");
	_attr_input_value_script($scope, "b");
});
const $if_content__kept__OR__$valueChange = /*@__PURE__*/ _or_setup("a8", 3, ($scope) => _attr_input_value($scope, "b", $scope._.h, $scope._.i));
const $if_content__kept = /*@__PURE__*/ _if_closure(1, 0, $if_content__kept__OR__$valueChange);
const $kept__OR__$valueChange = /*@__PURE__*/ _or_setup("a5", 9, ($scope) => _attr_input_value($scope, "a", $scope.h, $scope.i));
const $kept = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.c, $scope.h);
	$kept__OR__$valueChange($scope);
	$if_content__kept($scope);
}));
const $setup__script = _script("a2", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange3 = ($scope) => (_new_detail) => $if_content__detail($scope, _new_detail);
const $valueChange2 = ($scope) => (_new_kept) => $kept($scope, _new_kept);
_resumed.a1 = $valueChange3;
_resumed.a0 = $valueChange2;
