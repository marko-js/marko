// tags/wrap.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// template.marko
const $Panel_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $Panel_content__template = $template;
const $wrap_content__unit = /*@__PURE__*/ _closure_get_setup("a3", 4, /* @__PURE__ */ _fill_global("a5", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope.$.brand + $scope._.d)), "brand"));
const $wrap_content = /*@__PURE__*/ _content$1("a2", "<em> </em>", "D ", $wrap_content__unit);
const $if_content__setup = ($scope) => {
	$Panel_content__setup($scope.a);
	$Panel_content__tag_input_unit($scope.a, "km");
};
const $Panel_content__setup = ($scope) => $input_content_direct($scope.a, $wrap_content($scope));
const $Panel_content__tag_input_unit = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($wrap_content__unit));
const $if = /*@__PURE__*/ _if(0, $Panel_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Panel_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
