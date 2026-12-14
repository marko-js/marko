// tags/panel.marko
const $template = "<!><!><!>";
const $if_content__fmt = /*@__PURE__*/ _if_closure(0, 0, /* @__PURE__ */ _fill_global("b1", ($scope) => _text($scope.a, $scope._.f($scope.$.brand)), 1, "brand"), "b2");
const $if_content__setup = $if_content__fmt;
const $fmt2 = /*@__PURE__*/ _const(5, $if_content__fmt);
const $input_unit = /*@__PURE__*/ _const(3, ($scope) => $fmt2($scope, $fmt($scope)));
const $if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $fmt = ($scope) => (b) => b + $scope.d;
_bind_resume("b0 d", $fmt);

// template.marko
const $catch_content__setup = ($scope) => {
	$input_unit($scope.a, "km");
	$input_show($scope.a, true);
};
const $catch_content = _content$1("a1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $catch_content__setup);
