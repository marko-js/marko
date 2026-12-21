// tags/read.marko
const $setup__script$1 = _script("c0", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.d.value());
}));

// tags/child.marko
const $value = ($scope) => function() {
	return $scope.d;
};
_resumed[_filled_id("b0 d")] = $value;

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
