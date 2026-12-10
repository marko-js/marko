// tags/child.marko
const $held = /*@__PURE__*/ _fill_let("b1", 8);
const $shown = _let(9, ($scope) => _text($scope.d, $scope.j));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.b, "click", function() {
		$held($scope, $scope.h);
	});
	_on($scope.c, "click", function() {
		const f = $scope.h;
		console.log(($scope.i === f ? "same:" : "new:") + f());
		$shown($scope, f());
	});
});

// template.marko
const $fn = ($scope) => function() {
	return "f:" + $scope.e;
};
_bind_resume("a0 e", $fn);
