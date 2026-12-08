// template.marko
const $for_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$scope.c();
}));
function $api() {
	return this.go;
}
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed.a1 = $api;
_resumed.a0 = $go;
