// tags/journal.marko
const $shared_content__items__script = _script("b1", ($scope) => console.log($scope.a.join(",")));
const $shared_content__items = /*@__PURE__*/ _let(0, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__items__script($scope);
});
const $add$1 = _shared_var_resume("b2", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $_return = ($scope) => function(item) {
	$shared_content__items($scope, [...$scope.a, item]);
};
_resumed.b0 = $_return;

// template.marko
const $add = _var_resume("a0", /*@__PURE__*/ _const(6));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.e, "click", function() {
		$scope.g("a");
	});
	_on($scope.f, "click", function() {
		$scope.h("b");
	});
});
const $addMore = _var_resume("a1", /*@__PURE__*/ _const(7));
