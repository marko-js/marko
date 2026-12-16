// tags/toasts.marko
const $for_content__$params = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let(2, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.c]);
});
const $toast = _shared_var_resume("b1", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.c, text]);
};
_resumed.b0 = $_return;

// template.marko
const $if_content__toast = _var_resume("a1", /*@__PURE__*/ _const(3));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$scope.d("a");
}));
const $catch_content = _content("a0", "caught");
