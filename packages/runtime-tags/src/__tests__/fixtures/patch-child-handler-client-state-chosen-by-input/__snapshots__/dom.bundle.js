// tags/pick.marko
const $input_onPick__script = _script_patch("b0 d", ($scope) => _on($scope.a, "click", $scope.d));

// template.marko
const $n = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => _text($scope.a, $scope.f));
const $onPick2 = ($scope) => () => {
	$n($scope, $scope.f + 10);
};
const $onPick = ($scope) => () => {
	$n($scope, $scope.f + 1);
};
_resumed.a1 = $onPick2;
_resumed.a0 = $onPick;
