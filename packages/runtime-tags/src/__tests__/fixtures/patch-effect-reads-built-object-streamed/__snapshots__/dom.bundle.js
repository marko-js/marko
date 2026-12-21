// template.marko
const $item__script = _script_patch(_filled_id("a0 i"), ($scope) => {
	$scope.a.textContent = JSON.stringify($scope.i);
	console.log("run", JSON.stringify($scope.i));
});
