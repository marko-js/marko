// tags/make.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;

// template.marko
const $held = _fill_let_change("a3", 7);
const $fn = _var_resume("a1", ($scope, fn) => $held($scope, fn, $valueChange));
const $setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$scope.h();
}));
function $valueChange(next) {
	console.log(next);
}
_resumed.a0 = $valueChange;
