// template.marko
const $for_content__selected = /*@__PURE__*/ _for_selector(1, 2, ($scope) => {
	_attr_class_item($scope.a, "active", $scope._.c === $scope.M);
	_text($scope.b, $scope._.c === $scope.M ? "yes" : "no");
});
const $for_content__hidden = /*@__PURE__*/ _for_selector(1, 3, ($scope) => _attr_class_item($scope.c, "visible", $scope._.d !== $scope.M));
const $for_content__focused = /*@__PURE__*/ _for_selector(1, 4, ($scope) => _attr_class_item($scope.d, "blurred", $scope._.e === $scope.M === false));
const $selected = /*@__PURE__*/ _let(2, $for_content__selected);
const $hidden = /*@__PURE__*/ _let(3, $for_content__hidden);
const $focused = /*@__PURE__*/ _let(4, $for_content__focused);
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$selected($scope, $hidden($scope, $focused($scope, 0)));
}));
