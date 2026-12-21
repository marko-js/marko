// tags/navx.marko
const $for_content__input_path__OR__item_href = /*@__PURE__*/ _or_setup("c2", 6, ($scope) => _attr_class_item($scope.a, "active", $scope.f === $scope._.f));
const $for_content__input_path = /*@__PURE__*/ _register("c1", /*@__PURE__*/ _for_closure(0, $for_content__input_path__OR__item_href, 7));
const $input_path = /*@__PURE__*/ _const(5, $for_content__input_path);

// template.marko
const $if_content__path = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_path($scope.a, $scope._.h)));
const $path = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, $if_content__path));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$path($scope, $scope.h === "/a" ? "/b" : "/a");
}));
