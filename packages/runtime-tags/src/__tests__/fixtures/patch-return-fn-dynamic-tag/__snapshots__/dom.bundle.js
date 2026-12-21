// tags/first.marko
const $_return$1 = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return$1;

// tags/second.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "w:" + $scope.c;
};
_resumed[_filled_id("c0 c")] = $_return;

// template.marko
const $fn = _var_resume("a0", /*@__PURE__*/ _const(8));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.i();
}));
