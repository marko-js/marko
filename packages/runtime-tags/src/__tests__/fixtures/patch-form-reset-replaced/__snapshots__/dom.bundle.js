// template.marko
const $else_content__setup__script = _script("a2", ($scope) => _attr_input_value_script($scope, "b"));
const $else_content__text__OR__$valueChange = /*@__PURE__*/ _or_setup("a9", 2, ($scope) => _attr_input_value($scope, "b", $scope._.g, $scope._.h));
const $else_content__text = /*@__PURE__*/ _if_closure(0, 1, $else_content__text__OR__$valueChange);
const $if_content__setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "b"));
const $if_content__text__OR__$valueChange = /*@__PURE__*/ _or_setup("a6", 2, ($scope) => _attr_input_value($scope, "b", $scope._.g, $scope._.h));
const $if_content__text = /*@__PURE__*/ _if_closure(0, 0, $if_content__text__OR__$valueChange);
const $text = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => {
	$if_content__text($scope);
	$else_content__text($scope);
}));
const $valueChange2 = ($scope) => (_new_text) => $text($scope, _new_text);
_resumed.a0 = $valueChange2;
