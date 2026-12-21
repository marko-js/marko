// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<li> </li>", "D ", 0, $for_content__$params);
const $if_content__items = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__for($scope, [$scope._.f])));
const $items = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, $if_content__items));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.f, "b"]);
}));
