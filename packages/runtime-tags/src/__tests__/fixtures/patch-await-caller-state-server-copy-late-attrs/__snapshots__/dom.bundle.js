// tags/show-await.marko
const $await_content__x = ($scope, x) => {
	_attr($scope.a, "href", x);
	_attr_class($scope.a, x);
	_attr($scope.a, "data-x", x);
	_text($scope.b, x);
};
const $await_content__$params = $await_content__x;
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_promise($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
