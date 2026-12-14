// tags/make.marko
const $for_content__held = _fill_let("b2", 3);
const $for_content__setup = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_bind_resume("b0 d", $go);
