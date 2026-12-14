// tags/navx.marko
const $for_content__input_path__OR__item_href = /*@__PURE__*/ _or(6, ($scope) => _attr_class_item($scope.a, "active", $scope.f === $scope._.f), "c0");
const $for_content__input_path = /*@__PURE__*/ _for_closure(0, $for_content__input_path__OR__item_href, "c4", 7);
const $input_path = /*@__PURE__*/ _const(5, $for_content__input_path);

// template.marko
const $if_content__path = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_path($scope.a, $scope._.h), "a5");
const $path = /*@__PURE__*/ _fill_let("a4", 7, $if_content__path);
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$path($scope, $scope.h === "/a" ? "/b" : "/a");
}));
