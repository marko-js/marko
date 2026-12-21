// tags/make.marko
const $go2 = _fill("b2", /*@__PURE__*/ _let(4));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.e();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed.b0 = $go;
