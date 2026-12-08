// template.marko
const $for_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.c();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed.a0 = $go;
