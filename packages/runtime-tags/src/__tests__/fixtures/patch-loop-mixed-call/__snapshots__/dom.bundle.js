// template.marko
const $for_content__$params = ($scope, entry) => _text($scope.a, entry);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<li> </li>", "D ", 0, $for_content__$params);
const $input_extra__OR__items = /*@__PURE__*/ _or(6, ($scope) => $for($scope, [$scope.f.concat($scope.e)]), "a1");
const $items = /*@__PURE__*/ _fill_let("a2", 5, $input_extra__OR__items);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$items($scope, [...$scope.f, "b"]);
}));
