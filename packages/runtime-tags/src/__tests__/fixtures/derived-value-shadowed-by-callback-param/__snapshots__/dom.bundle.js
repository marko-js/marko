// template.marko
const sizes = ["S", "M"];
const $for_content__price = ($scope, price) => _text($scope.a, sizes.map((item) => item + " " + price).join(", "));
const $for_content__$params = ($scope, item) => $for_content__price($scope, "$" + item?.price);
const $for = /*@__PURE__*/ _for_of(1, "<p> </p>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f, "name"]));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$items($scope, $scope.f.toReversed());
}));
