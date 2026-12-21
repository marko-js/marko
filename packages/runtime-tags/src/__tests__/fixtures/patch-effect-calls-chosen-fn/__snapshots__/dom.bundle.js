// template.marko
const $pick__script = _script_patch(_filled_id("a2 i"), ($scope) => {
	$scope.a.textContent = $scope.i();
	console.log("run", $scope.i());
});
const $up = ($scope) => () => "U" + $scope.d;
const $low = ($scope) => () => "l" + $scope.d;
_resumed[_filled_id("a0 d")] = $up;
_resumed[_filled_id("a1 d")] = $low;
