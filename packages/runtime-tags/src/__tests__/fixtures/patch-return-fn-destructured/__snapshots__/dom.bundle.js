// tags/make.marko
const $_return = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;

// template.marko
const $pattern2 = _var_resume("a0", ($scope, $pattern) => $go($scope, $pattern.go));
const $go = /*@__PURE__*/ _const(7);
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$scope.h();
}));
