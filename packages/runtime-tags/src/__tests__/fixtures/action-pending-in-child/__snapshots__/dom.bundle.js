// tags/child.marko
const $input_go__script = _script("b0", ($scope) => _on($scope.a, "click", $scope.e));
const $input_go = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.b, $scope.e?.pending ? "going" : "idle");
	$input_go__script($scope);
});

// template.marko
const $go = _action(/*@__PURE__*/ _let(1, ($scope) => $input_go($scope.a, $scope.b)), 1, 0, 1, "a0");
