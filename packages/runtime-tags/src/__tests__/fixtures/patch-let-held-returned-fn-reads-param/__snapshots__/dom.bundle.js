// tags/make.marko
const $held = _fill("b2", /*@__PURE__*/ _let(6));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.g();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed[_filled_id("b0 d")] = $go;
