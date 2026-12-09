// tags/row.marko
const $input_onPick__script = _script_patch("b0 g", ($scope) => _on($scope.b, "click", $scope.g));

// template.marko
const $selected = /*@__PURE__*/ _fill_let("a2", 5, ($scope) => _text($scope.a, $scope.f));
const $onPick = ($scope) => function() {
	$selected($scope._, $scope._.f + $scope.d + 10);
};
_resumed.a0 = $onPick;
