// tags/toasts.marko
const $for_content__$params = ($scope, text) => _text($scope.a, text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let(1, ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.b]);
});
const $toast = _shared_var_resume("b1", /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c)), 0);
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.b, text]);
};
_resumed.b0 = $_return;

// template.marko
const $await_content2__toast = _var_resume("a1", /*@__PURE__*/ _const(3));
const $await_content2__setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$scope.d("a");
}));
const $placeholder_content = _content("a0", "loading...");
