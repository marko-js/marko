// template.marko
const $s2__script = _script("a2", ($scope) => $scope.a.textContent = String($scope.f.get()));
const $s2 = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => {
	$s_n($scope, $scope.f?.n);
	$s_get($scope, $scope.f?.get);
	$s2__script($scope);
}));
const $s_n = /*@__PURE__*/ _const(6);
const $s_get = /*@__PURE__*/ _const(7);
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$s2($scope, {
		n: $scope.g + 1,
		get: $scope.h
	});
}));
const $s = ($scope) => () => $scope.g + $scope.e;
_resumed.a0 = $s;
