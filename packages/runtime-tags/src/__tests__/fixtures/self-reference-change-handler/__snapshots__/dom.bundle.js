// template.marko
const $a = /*@__PURE__*/ _let_change(7, ($scope) => _text($scope.a, $scope.h));
const $x = /*@__PURE__*/ _let(6, ($scope) => $a($scope, $scope.g, $valueChange($scope)));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.b, "click", function() {
		$a($scope, $scope.h + "!");
	});
	_on($scope.c, "click", function() {
		$x($scope, "b");
	});
});
const $valueChange = ($scope) => function(next) {
	console.log("change", next, $scope.h);
};
_resumed.a0 = $valueChange;
