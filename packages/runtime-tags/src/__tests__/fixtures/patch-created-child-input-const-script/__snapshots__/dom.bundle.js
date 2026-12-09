// tags/probe.marko
const $input_label__OR__opts_items__OR__opts_label = _script_patch("b0 d f g", ($scope) => {
	$scope.f.push("x");
	document.body.dataset.seen = $scope.g + ":" + $scope.d;
	$scope.a.textContent += "run:" + $scope.f.length + ";";
});
