// tags/child.marko
const $Row_content2 = _content("b2", "<b>hi</b>");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d));
const $Row_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__content);
const $Row_content__input_show = /*@__PURE__*/ _closure_get(4, ($scope) => $Row_content__if($scope, $scope._.d ? 0 : 1), 0, "b1");
const $input_show__closure = /*@__PURE__*/ _closure($Row_content__input_show);
const $input_show = /*@__PURE__*/ _const(3, $input_show__closure);

// template.marko
const $show = /*@__PURE__*/ _let(2, ($scope) => $input_show($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));
