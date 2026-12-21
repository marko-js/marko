// tags/show-await.marko
const $await_content__setup__script = _script("b1", ($scope) => _on($scope.c, "click", function() {
	console.log($scope.h);
}));
const $await_content__a = _fill("b4", /*@__PURE__*/ _let(6, ($scope) => $await_content__a_v($scope, $scope.g?.v)));
const $await_content__b = _let(5, ($scope) => {
	_text($scope.a, $scope.f);
	$await_content__a($scope, {
		v: $scope.f,
		self: $a($scope)
	});
});
const $await_content__a_v = /*@__PURE__*/ _const(7);
const $await_content__$params = ($scope, x) => $await_content__b($scope, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;
const $a = ($scope) => () => $scope.g;
_resumed.b0 = $a;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.h)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, $if_content__p));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
