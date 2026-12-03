// tags/badge.marko
const $shared_content__count = /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.c, $scope.g);
	_return($scope, $scope.g);
});
const $count = _shared_var_resume("b2", /*@__PURE__*/ _const(7), 2);
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], +$scope.h + 1);
}));
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed.b0 = $valueChange;
