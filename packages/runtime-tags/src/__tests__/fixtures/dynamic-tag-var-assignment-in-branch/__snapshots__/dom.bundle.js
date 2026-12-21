// tags/counter.marko
const $x = /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, $scope.c);
	_return($scope, $scope.c);
});
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$x($scope, +$scope.c + 1);
}));
const $valueChange = ($scope) => (_new_x) => $x($scope, _new_x);
_resumed.b0 = $valueChange;

// template.marko
const $if_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope._["Aa"], 0);
}));
const $count = _var_resume("a0", ($scope, count) => {});
