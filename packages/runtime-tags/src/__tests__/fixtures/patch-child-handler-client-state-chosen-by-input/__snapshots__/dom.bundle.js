// tags/pick.marko
const $input_onPick__script = _script_patch(_filled_id("b0 d"), ($scope) => _on($scope.a, "click", $scope.d));

// template.marko
const $n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => _text($scope.a, $scope.f)));
const $onPick2 = ($scope) => () => {
	$n($scope, $scope.f + 10);
};
const $onPick = ($scope) => () => {
	$n($scope, $scope.f + 1);
};
_resumed.a1 = $onPick2;
_resumed.a0 = $onPick;
