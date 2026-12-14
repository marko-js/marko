// tags/wrap.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__item = /*@__PURE__*/ _closure_get(13, ($scope) => $for_content__dynamicTag($scope, $scope._._.l), "e1", ($scope) => $scope._._);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item = /*@__PURE__*/ _if_closure(3, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.l));
const $if_content__setup = $if_content__item;
const $item__closure = /*@__PURE__*/ _closure($for_content__item);
const $item = _fill_var_resume("e0", /*@__PURE__*/ _const(11, ($scope) => {
	$if_content__item($scope);
	$item__closure($scope);
}));
const $if = /*@__PURE__*/ _if(3, "<header><!></header>", "D%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("e6", 12, ($scope) => $if($scope, $scope.m ? 0 : 1));
const $setup__script = _script("e4", ($scope) => _on($scope.c, "click", function() {
	$open($scope, !$scope.m);
}));

// tags/host.marko
const $Item_content__input_label = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.d), "d1", 0, "d2", 0);
const $Item_content = _content$1("d0", "<strong> </strong>", "D ", $Item_content__input_label);
