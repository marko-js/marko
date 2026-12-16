// template.marko
const $placeholder_content = _content$1("a2", "wait");
const $page = /*@__PURE__*/ _fill_draft("a7", 8, ($scope) => _text($scope.b, $scope.i));
const $pattern2 = _action(_let(10, ($scope) => {
	$save($scope, $scope.k[0]);
	$saving($scope, $scope.k[1]);
}), "a0", 0, 1);
const $save = /*@__PURE__*/ _const(11);
const $saving = /*@__PURE__*/ _const(12, ($scope) => _text($scope.c, $scope.m ? "saving" : "idle"));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$scope.l();
	$page($scope, $scope.i + 1);
}));
