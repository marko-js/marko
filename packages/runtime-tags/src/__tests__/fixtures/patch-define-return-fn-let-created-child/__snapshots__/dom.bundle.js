// tags/holder.marko
const $held = _fill_let("b4", 7);
const $fn = _var_resume("b2", $held);
const $setup__script = _script("b3", ($scope) => _on($scope.c, "click", function() {
	$scope.h();
}));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("b0 c", $_return);
