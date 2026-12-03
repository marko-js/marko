// template.marko
const $all = /*@__PURE__*/ _const(3, ($scope) => _text($scope.b, $scope.d.go?.pending ? "going" : "idle"));
const $go = _action(/*@__PURE__*/ _let(2, ($scope) => $all($scope, { go: $scope.c })), 2, 0, 1, "a0");
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.d.go();
}));
