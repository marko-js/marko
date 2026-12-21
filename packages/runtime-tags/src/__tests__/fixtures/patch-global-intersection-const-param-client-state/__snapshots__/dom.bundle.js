// template.marko
const $x = /*@__PURE__*/ _const(8, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(9, ($scope) => _text($scope.a, $scope.i + $scope.$.suffix)), "suffix"));
const $input_a__OR__count = /*@__PURE__*/ _or_setup("a3", 7, ($scope) => $x($scope, $scope.f + $scope.g));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	$input_a__OR__count($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
