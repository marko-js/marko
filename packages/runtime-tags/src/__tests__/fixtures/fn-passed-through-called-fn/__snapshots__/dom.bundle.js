// template.marko
const $for_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$scope.c();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
function $keep(f) {
	return () => f;
}
_resumed.a0 = $go;
_resumed.a1 = $keep;
