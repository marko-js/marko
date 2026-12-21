// tags/counter-box.marko
const $count = _fill("b1", /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.a, $scope.e);
	_return($scope, $scope.e);
}));
function $onChange(v) {
	console.log("change", v);
}
_resumed.b0 = $onChange;
