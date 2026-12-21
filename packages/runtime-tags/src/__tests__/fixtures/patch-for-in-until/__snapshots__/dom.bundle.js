// template.marko
const $for_content__setup = ($scope) => _text($scope.a, $scope.M);
const $for_content__$params = ($scope, $_, v) => _text($scope.b, v);
const $for = /*@__PURE__*/ _for_in(0, "<li><!>=<!></li>", "D%c%", $for_content__setup, $for_content__$params);
const $input_label__OR__count = /*@__PURE__*/ _or_setup("a2", 8, ($scope) => $for($scope, [{
	a: $scope.f,
	b: $scope.h
}]));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, $input_label__OR__count));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.h + 1);
}));
