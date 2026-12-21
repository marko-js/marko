// template.marko
const $for_content__input_suffix = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.b, $scope._._.f), ($scope) => $scope._._, "a5", 0);
const $for_content__setup = $for_content__input_suffix;
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $List_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<li><!><!></li>", "D%b%", $for_content__setup, $for_content__$params);
const $List_content__items = ($scope, items) => $List_content__for($scope, [items]);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(7, ($scope) => $List_content__items($scope.a, $scope.h % 2 ? ["a"] : ["a", "b"])));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.h + 1);
}));
