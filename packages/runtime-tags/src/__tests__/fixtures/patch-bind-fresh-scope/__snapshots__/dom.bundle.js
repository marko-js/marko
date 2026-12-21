// tags/store.marko
const $last = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(0, ($scope) => _return($scope, {
	last: $scope.a,
	set: $_return($scope)
})));
const $_return = ($scope) => function(next) {
	$last($scope, next);
};
_resumed.b0 = $_return;

// template.marko
const $if_content__store = _var_resume("a0", ($scope, store) => {
	_text($scope.c, store?.last);
	$if_content__count($scope, 0, store?.set);
});
const $if_content__count = /*@__PURE__*/ _fill_let_change("a3", 8, ($scope) => _text($scope.d, $scope.i));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.e, "click", function() {
	$if_content__count($scope, +$scope.i + 1);
}));
