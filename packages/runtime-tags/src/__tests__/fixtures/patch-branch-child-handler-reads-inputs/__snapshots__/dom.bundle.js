// tags/pick.marko
const $input_onPick__script = _script_patch(_filled_id("b0 d"), ($scope) => _on($scope.a, "click", $scope.d));

// template.marko
const $picked = _let(7, ($scope) => _text($scope.a, $scope.h));
const $onPick = ($scope) => function() {
	$picked($scope._, $scope._.f + $scope._.g);
};
_resumed.a0 = $onPick;
