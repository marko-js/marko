// tags/counter.marko
const $shared_content__count = /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a));
const $count = _shared_var_resume("b1", /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e)), 2);
const $setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], +$scope.e + 1);
}));
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed.b0 = $valueChange;

// template.marko
const $placeholder_content = _content("a0", "loading...");
