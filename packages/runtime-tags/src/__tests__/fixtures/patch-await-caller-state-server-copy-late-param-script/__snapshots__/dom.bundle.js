// tags/show-await.marko
const $await_content__input_label__OR__x__script = _script_patch("b0 ^e c", ($scope) => document.title = $scope.c + ":" + $scope._.e);
const $await_content__input_label__OR__x = /*@__PURE__*/ _or(3, $await_content__input_label__OR__x__script, "b2");
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$await_content__input_label__OR__x($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.h), "a4");
const $p = /*@__PURE__*/ _fill_let("a3", 7, $if_content__p);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
