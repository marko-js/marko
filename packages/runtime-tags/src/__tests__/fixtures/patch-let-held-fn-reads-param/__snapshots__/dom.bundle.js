// tags/make.marko
const $api2 = _fill("b1", /*@__PURE__*/ _let(3, ($scope) => _return($scope, $scope.d)));
const $api$1 = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed.b0 = $api$1;

// template.marko
const $api = _var_resume("a0", /*@__PURE__*/ _const(6));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.g.go();
}));
