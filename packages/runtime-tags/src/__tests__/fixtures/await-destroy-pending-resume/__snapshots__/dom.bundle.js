// template.marko
const $await_content__$params = ($scope, data) => _text($scope.a, data);
const $placeholder_content = _content("a1", "loading");
const $await_content = /*@__PURE__*/ _await_content(0, "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__await_promise($scope, resolveAfter($scope._._.c, 3)), ($scope) => $scope._._, "a0");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content));
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let(2, ($scope) => {
	$if($scope, $scope.c < 2 ? 0 : 1);
	$value__closure($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$value($scope, +$scope.c + 1);
}));
