// tags/navlist.marko
const $for_content__input_path__OR__item_href = /*@__PURE__*/ _or(5, ($scope) => _attr_class_item($scope.a, "active", $scope.e === $scope._.e), "b0");
const $for_content__input_path = /*@__PURE__*/ _for_closure(0, $for_content__input_path__OR__item_href, "b2", 5);
const $input_path = /*@__PURE__*/ _const(4, $for_content__input_path);

// template.marko
const $path = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_path($scope.a, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$path($scope, $scope.f === "/a" ? "/b" : "/a");
}));
