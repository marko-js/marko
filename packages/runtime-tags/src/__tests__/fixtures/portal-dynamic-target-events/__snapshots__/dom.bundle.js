// template.marko
const $target = /*@__PURE__*/ _let(4, ($scope) => _portal_with($scope, $scope.e, (el, fresh) => {
	if (fresh) _portal_on_move($scope, 0, el);
}, 1));
const $hits__OR__enabled__script = _script("a1", ($scope) => _portal_on($scope, 0, _portal_resolve($scope.S1), "click", $scope.g && (() => $hits($scope, +$scope.f + 1) - 1)));
const $hits__OR__enabled = /*@__PURE__*/ _or(7, $hits__OR__enabled__script);
const $hits = /*@__PURE__*/ _let(5, ($scope) => {
	_text($scope.c, $scope.f);
	$hits__OR__enabled($scope);
});
const $enabled = /*@__PURE__*/ _let(6, $hits__OR__enabled);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$target($scope, $scope.e === "#a" ? "#b" : "head");
	});
	_on($scope.b, "click", function() {
		$enabled($scope, !$scope.g);
	});
});
