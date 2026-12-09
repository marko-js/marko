// tags/counter-box.marko
const $count = _fill_let("b1", 4, ($scope) => {
	_text($scope.a, $scope.e);
	_return($scope, $scope.e);
});
function $onChange(v) {
	console.log("change", v);
}
_resumed.b0 = $onChange;
