// template.marko
const $input_auto__OR__go__script = _script("a1", ($scope) => {
	console.log("effect");
	if ($scope.e) $scope.f();
});
const $input_auto__OR__go = /*@__PURE__*/ _or(6, $input_auto__OR__go__script);
const $go__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.f));
const $go = _action(/*@__PURE__*/ _let(5, ($scope) => {
	$go_pending($scope, $scope.f?.pending);
	$input_auto__OR__go($scope);
	$go__script($scope);
}), 5, 0, ($_) => $go_pending, "a0");
const $go_pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.b, $scope.h ? "going" : "idle"));
