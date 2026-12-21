// tags/child.marko
const $for_content__input_count__OR__item__script = _script_patch(_filled_id("b0 ^e c"), ($scope) => console.log("row count", $scope.c, $scope._.e));
const $for_content__input_count__OR__item = /*@__PURE__*/ _or_setup("b3", 3, $for_content__input_count__OR__item__script);
const $for_content__input_count = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _for_closure(0, $for_content__input_count__OR__item, 5));
const $input_count = /*@__PURE__*/ _const(4, $for_content__input_count);

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.b, $scope.i);
	$input_count($scope.c, $scope.i);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.i + 1);
}));
