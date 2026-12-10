// tags/show-await.marko
const $if_content__x = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.c), "b0");
const $if_content__n = _let(2, ($scope) => _text($scope.b, $scope.c));
const $if_content__setup = ($scope) => {
	$if_content__x._($scope);
	$if_content__n($scope, 3);
};
const $await_content__if = /*@__PURE__*/ _if(0, "<p><!>:<!></p>", "D%c%", $if_content__setup);
const $await_content__x__$global_flag = /*@__PURE__*/ _fill_global("b3", ($scope) => $await_content__if($scope, $scope.c && $scope.$.flag ? 0 : 1), 3, "flag");
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	$await_content__x__$global_flag($scope);
	$if_content__x($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g), "a3");
const $p = /*@__PURE__*/ _fill_let("a2", 6, $if_content__p);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
