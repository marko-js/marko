// template.marko
const $getTitle2__script = _script_patch(_filled_id("a1 e"), ($scope) => {
	$scope.a.textContent = $scope.e();
	console.log("run", $scope.e());
});
const $getTitle = ($scope) => () => $scope.d;
_resumed[_filled_id("a0 d")] = $getTitle;
