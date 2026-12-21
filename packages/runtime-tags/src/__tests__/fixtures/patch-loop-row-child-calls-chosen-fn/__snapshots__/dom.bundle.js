// tags/label-view.marko
const $input__script = _script_patch(_filled_id("b0 c"), ($scope) => {
	$scope.a.textContent = $scope.c.get();
	console.log("run", $scope.c.get());
});

// template.marko
const $up = ($scope) => () => "U" + $scope.d;
const $low = ($scope) => () => "l" + $scope.d;
_resumed[_filled_id("a0 d")] = $up;
_resumed[_filled_id("a1 d")] = $low;
