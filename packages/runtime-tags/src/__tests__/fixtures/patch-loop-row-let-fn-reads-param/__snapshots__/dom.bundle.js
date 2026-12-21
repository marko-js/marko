// tags/make.marko
const $for_content__held = _fill("b3", /*@__PURE__*/ _let(3));
const $for_content__setup = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_resumed[_filled_id("b0 d")] = $go;
