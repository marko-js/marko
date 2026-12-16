// template.marko
const $for_content__$params = ($scope, i) => _text($scope.a, i);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<li> </li>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let(3, ($scope) => $for($scope, [$scope.d ? [1, 2] : []]));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, false);
}));
