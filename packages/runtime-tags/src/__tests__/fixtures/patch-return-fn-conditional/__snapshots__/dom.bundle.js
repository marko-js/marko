// tags/make.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;

// template.marko
const $fn = _var_resume("a0", /*@__PURE__*/ _const(6));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.g();
}));
