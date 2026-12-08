// template.marko
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.g();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed.a0 = $go;
