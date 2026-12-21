// template.marko
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(4, ($scope) => _text($scope.d, $scope.e)));
const $setup__$global = _fill_global("a1", _script_patch("a1", ($scope) => {
	$scope.$;
	$scope.a.dataset.runs = String(+($scope.a.dataset.runs || 0) + 1);
}), "");
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.e + 1);
}));
