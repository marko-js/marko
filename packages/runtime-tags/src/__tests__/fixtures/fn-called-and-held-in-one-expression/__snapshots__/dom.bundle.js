// template.marko
const $for_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = typeof $scope.c === "function" ? $scope.c() : "result";
}));
const $get = ($scope) => () => "v:" + $scope.d;
_resumed.a0 = $get;
