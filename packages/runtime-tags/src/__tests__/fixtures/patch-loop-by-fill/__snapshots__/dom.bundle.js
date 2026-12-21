// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item?.n);
const $for = /*@__PURE__*/ _for_of(0, "<li> </li>", "D ", 0, $for_content__$params);
const $input_keyField__OR__items = /*@__PURE__*/ _or_setup("a2", 6, ($scope) => $for($scope, [$scope.f, function(item) {
	return item[$scope.e];
}]));
const $items = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, $input_keyField__OR__items));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.f, {
		n: 3,
		id: "z"
	}]);
}));
