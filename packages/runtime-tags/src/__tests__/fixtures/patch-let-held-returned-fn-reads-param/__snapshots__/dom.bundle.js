// tags/make.marko
const $held = _fill_let("b3", 6);
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$scope.g();
}));
const $get = ($scope) => () => $scope.e;
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_bind_resume("b1 e", $get);
_bind_resume("b0 d", $go);
