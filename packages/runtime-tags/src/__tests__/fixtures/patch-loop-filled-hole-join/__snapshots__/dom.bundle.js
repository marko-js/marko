// tags/feed-list.marko
const $for_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$hovered($scope._, $scope.f);
}));
const $for_content__hovered__OR__item_id = /*@__PURE__*/ _or_setup("b6", 7, ($scope) => _attr_class_item($scope.a, "hovered", $scope._.f === $scope.f));
const $for_content__hovered = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _for_closure(0, $for_content__hovered__OR__item_id, 7));
const $hovered = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, $for_content__hovered));

// template.marko
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h ? "open" : "closed")));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.h);
}));
