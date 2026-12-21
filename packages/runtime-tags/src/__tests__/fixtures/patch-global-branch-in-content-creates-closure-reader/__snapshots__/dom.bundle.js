// tags/wrap.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// template.marko
const $wrap_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", /* @__PURE__ */ _closure_get(2, ($scope) => _text($scope.a, "q" + $scope._._.b), ($scope) => $scope._._), "<em> </em>", "D ", /* @__PURE__ */ _closure_get(2, ($scope) => _text($scope.a, "other " + $scope._._.b), ($scope) => $scope._._));
const $wrap_content = /*@__PURE__*/ _content$1("a1", "<!><!><!>", "b%", /* @__PURE__ */ _fill_global("a3", ($scope) => $wrap_content__if($scope, $scope.$.brand === "q" ? 0 : 1), "brand"));
const $if_content__unit = /*@__PURE__*/ _const(1);
const $if_content__setup = ($scope) => {
	$input_content_direct($scope.a, $wrap_content($scope));
	$if_content__unit($scope, "km");
};
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
