// tags/label-view.marko
const $get__script = _script_patch(_filled_id("b0 h"), ($scope) => {
	$scope.a.textContent = $scope.h();
	console.log("run", $scope.h());
});

// template.marko
const $up = ($scope) => () => "U" + $scope.d;
const $low = ($scope) => () => "l" + $scope.d;
_resumed[_filled_id("a0 d")] = $up;
_resumed[_filled_id("a1 d")] = $low;
