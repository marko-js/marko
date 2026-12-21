// tags/wrap.marko
_dynamic_tag_var_resume(2);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(6, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.m));
const $if_content__setup = $if_content__item;
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2, 0, ($_) => $value);
const $if = /*@__PURE__*/ _if(6, "<header><!></header>", "D%", $if_content__setup);
const $item = _var_resume("e0", /*@__PURE__*/ _fill("e0", /*@__PURE__*/ _const(12, ($scope) => {
	_attr_content($scope, "f", $scope.m);
	$dynamicTag2($scope, $scope.m);
	$if($scope, $scope.m ? 0 : 1);
	$if_content__item($scope);
})));
const $value = _var_resume("e1", /*@__PURE__*/ _fill("e1", ($scope, value) => _text($scope.e, value)));
