// tags/show-await.marko
const $if_content__x = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.c)));
const $if_content__n = _let(2, ($scope) => _text($scope.b, $scope.c));
const $if_content__setup = ($scope) => {
	$if_content__x._($scope);
	$if_content__n($scope, 3);
};
const $await_content__if = /*@__PURE__*/ _if(0, "<p><!>:<!></p>", "D%c%", $if_content__setup);
const $await_content__x__$global_flag = /*@__PURE__*/ _fill_global("b1", /*@__PURE__*/ _global_or(3, ($scope) => $await_content__if($scope, $scope.c && $scope.$.flag ? 0 : 1)), "flag");
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	$await_content__x__$global_flag($scope);
	$if_content__x($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $if_content__p));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
