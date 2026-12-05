// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(5, ($scope) => {
	$go($scope, $scope.f[0]);
	$pending($scope, $scope.f[1]);
}), 0, 1, "a0");
const $input_auto__OR__go__script = _script("a1", ($scope) => {
	console.log("effect");
	if ($scope.e) $scope.g();
});
const $input_auto__OR__go = /*@__PURE__*/ _or(7, $input_auto__OR__go__script);
const $go__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.g));
const $go = /*@__PURE__*/ _const(6, ($scope) => {
	$input_auto__OR__go($scope);
	$go__script($scope);
});
const $pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.b, $scope.i ? "going" : "idle"));
