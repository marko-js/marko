// template.marko
const $await_content__unit__OR__v = /*@__PURE__*/ _or(3, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope.a, $scope.$.brand + $scope._.b + $scope.c)), "brand"));
const $await_content__setup = /* @__PURE__ */ _closure_get(2, $await_content__unit__OR__v);
const $await_content__$params = /* @__PURE__ */ _const(2, $await_content__unit__OR__v);
const $if_content__unit = /*@__PURE__*/ _const(1);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__setup = ($scope) => {
	$await_content($scope);
	$if_content__unit($scope, "km");
	$if_content__await_promise($scope, resolveAfter("x", 1));
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
