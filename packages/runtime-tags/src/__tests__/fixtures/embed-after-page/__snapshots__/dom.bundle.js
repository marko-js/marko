// counter.marko
const $count = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $setup__script$1 = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.c + 1);
	});
	onAbort($scope, 0, () => console.log("destroyed"));
});

// template.marko
const $setup__script = _script("b0", ($scope) => _on($scope.c, "click", function() {
	const child = window.M.child;
	initEmbedded(Object.keys(child.e)[0]);
}));
