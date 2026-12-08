// template.marko
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	document.getElementById("out").textContent = $scope.f();
}));
const $get = ($scope) => () => "v:" + $scope.e;
_resumed.a0 = $get;
