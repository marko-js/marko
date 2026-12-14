// tags/make.marko
const $held = _fill_let("b2", 5);
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.f();
}));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_bind_resume("b0 d", $go);
