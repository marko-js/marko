// tags/make.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("c0 c", $_return);

// tags/holder.marko
const $held = _fill_let("b2", 7);
const $fn = _var_resume("b0", $held);
const $setup__script = _script("b1", ($scope) => _on($scope.c, "click", function() {
	$scope.h();
}));
