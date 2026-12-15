// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(6, ($scope) => {
	$go($scope, $scope.g[0]);
	$pending($scope, $scope.g[1]);
}), "a1", ($scope) => $scope.f, 1);
const $input_auto__OR__go__script = _script("a2", ($scope) => {
	console.log("effect");
	if ($scope.e) $scope.h();
});
const $input_auto__OR__go = /*@__PURE__*/ _or(8, $input_auto__OR__go__script);
const $go__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.h));
const $go = /*@__PURE__*/ _const(7, ($scope) => {
	$input_auto__OR__go($scope);
	$go__script($scope);
});
const $pending = /*@__PURE__*/ _const(9, ($scope) => _text($scope.b, $scope.j ? "going" : "idle"));
function $goFn2() {
	return new Promise(() => {});
}
_resumed.a0 = $goFn2;
