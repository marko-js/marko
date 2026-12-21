// tags/list.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__item_content = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.d)));
const $for_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__item_content);
const $for_content__open = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _for_closure(1, ($scope) => $for_content__if($scope, $scope._.f ? 0 : 1), 6));
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, $for_content__open));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $item_content = /*@__PURE__*/ _content_closures(/*@__PURE__*/ _content$1("a0", "<em> </em>", "D "), { 1: ($scope) => _text($scope.a, $scope.b) });
_resumed.a0 = $item_content;
