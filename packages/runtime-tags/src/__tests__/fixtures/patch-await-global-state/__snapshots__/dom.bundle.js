// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $count__$global_suffix = /*@__PURE__*/ _fill_global("a0", ($scope) => $await_promise($scope, Promise.resolve($scope.d + $scope.$.suffix)), 4, "suffix");
const $count = /*@__PURE__*/ _fill_let("a2", 3, ($scope) => {
	_text($scope.c, $scope.d);
	$count__$global_suffix($scope);
});
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.d + 1);
}));
