// tags/label.marko
const $get__script = _script_patch(_filled_id("b0 d"), ($scope) => {
	$scope.a.textContent = $scope.d();
	console.log("run", $scope.d());
});

// template.marko
const $get = ($scope) => function() {
	return $scope.f;
};
_resumed[_filled_id("a0 f")] = $get;
