// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// tags/panel.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $wrap_content__input_unit = /*@__PURE__*/ _closure_get_setup("b1", 4, /* @__PURE__ */ _fill_global("b2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope.$.brand + $scope._.d)), "brand"));
const $wrap_content = /*@__PURE__*/ _content$1("b0", "<em> </em>", "D ", $wrap_content__input_unit);
function $setup($scope) {
	$input_content_direct($scope.a, $wrap_content($scope));
}
const $input_unit__closure = /*@__PURE__*/ _closure($wrap_content__input_unit);
const $input_unit = /*@__PURE__*/ _const(3, $input_unit__closure);

// template.marko
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$input_unit($scope.a, "km");
};
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
