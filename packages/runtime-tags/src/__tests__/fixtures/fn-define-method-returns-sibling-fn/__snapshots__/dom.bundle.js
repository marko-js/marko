// template.marko
const $for_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = $scope.c();
}));
function $onGet() {
	return this.onRead;
}
const $onRead = ($scope) => () => "v:" + $scope.d;
_resumed.a1 = $onGet;
_resumed.a0 = $onRead;
