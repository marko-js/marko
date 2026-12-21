// tags/holder.marko
const $held = _fill("b4", /*@__PURE__*/ _let(7));
const $fn = _var_resume("b1", $held);
const $setup__script = _script("b2", ($scope) => _on($scope.c, "click", function() {
	$scope.h();
}));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;
