// tags/show-await.marko
const $catch_content = _content$1("b3", "failed");
const $try_content__input_label__OR__x__script = _script_patch(_filled_id("b0 ^^e ^d"), ($scope) => document.title = $scope._.d + ":" + $scope._._.e);
const $try_content__input_label__OR__x = /*@__PURE__*/ _or_setup("b6", 0, $try_content__input_label__OR__x__script);
const $try_content__x = /*@__PURE__*/ _closure_get_setup("b2", 6, $try_content__input_label__OR__x);
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$await_content__x__closure($scope);
});
const $await_content__$params = $await_content__x;
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.h)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, $if_content__p));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
