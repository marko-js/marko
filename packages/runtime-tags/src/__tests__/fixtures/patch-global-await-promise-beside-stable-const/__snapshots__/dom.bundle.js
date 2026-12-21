// template.marko
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a2", /*@__PURE__*/ _global_or(2, ($scope) => $if_content__await_promise($scope, resolveAfter($scope.$.brand + $scope.b, 1))), "brand"));
const $if_content__setup = ($scope) => {
	$await_content($scope);
	$if_content__unit($scope, "km");
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
