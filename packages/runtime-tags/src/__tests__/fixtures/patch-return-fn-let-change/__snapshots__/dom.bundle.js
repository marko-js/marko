// tags/make.marko
const $_return = ($scope) => (next) => {
	document.getElementById("out").textContent = "v:" + $scope.c + next;
};
_resumed[_filled_id("b0 c")] = $_return;

// template.marko
const $x = /*@__PURE__*/ _fill_let_change("a2", 7);
const $fn = _var_resume("a0", ($scope, fn) => $x($scope, 0, fn));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$x($scope, $scope.h + 1);
}));
