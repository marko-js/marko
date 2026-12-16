// tags/sprites.marko
_shared_ready("b0");

// tags/toasts.marko
const $for_content__$params = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let(1, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.b]);
});
const $toast$1 = _shared_var_resume("c1", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.b, text]);
};
_resumed.c0 = $_return;

// template.marko
const $setup__script = _script("a1", ($scope) => _on($scope.d, "click", function() {
	$scope.e("saved");
}));
const $toast = _var_resume("a0", /*@__PURE__*/ _const(4));
