// tags/wrap.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__item = /*@__PURE__*/ _closure_get_setup("e2", 13, ($scope) => $for_content__dynamicTag($scope, $scope._._.l), ($scope) => $scope._._);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.l));
const $if_content__setup = $if_content__item;
const $item__closure = /*@__PURE__*/ _closure($for_content__item);
const $item = _var_resume("e0", /*@__PURE__*/ _fill("e0", /*@__PURE__*/ _const(11, ($scope) => {
	$if_content__item($scope);
	$item__closure($scope);
})));
const $if = /*@__PURE__*/ _if(3, "<header><!></header>", "D%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("e3", /*@__PURE__*/ _let(12, ($scope) => $if($scope, $scope.m ? 0 : 1)));
const $setup__script = _script("e1", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.m);
}));

// tags/host.marko
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("d1", 6, ($scope) => _text($scope.a, $scope._.d), 0, "d2", 0);
const $Item_content = _content$1("d0", "<strong> </strong>", "D ", $Item_content__input_label);
