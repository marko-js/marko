// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $if_content__setup = ($scope) => {
	$Panel_content__setup($scope.a);
	$Panel_content__unit($scope.a, "km");
};
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $Panel_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $Panel_content__setup = $await_content;
const $Panel_content__unit = /*@__PURE__*/ _const(3, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(4, ($scope) => $Panel_content__await_promise($scope, resolveAfter($scope.$.brand + $scope.d, 1))), "brand"));
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
