// tags/fmt-view.marko
const $template = "<em> </em>";
const $input__$global_brand = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope.a, $scope.c.fn($scope.$.brand))), "brand");
const $input = /*@__PURE__*/ _const(2, $input__$global_brand);

// template.marko
const $if_content__fmt = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input($scope.a, { fn: $scope._.c })));
const $if_content__setup = $if_content__fmt;
const $catch_content__fmt = /*@__PURE__*/ _const(2, $if_content__fmt);
const $catch_content__unit = /*@__PURE__*/ _const(1, ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__setup__$global_unit = /*@__PURE__*/ _fill_global("a4", ($scope) => $catch_content__unit($scope, $scope.$.unit), "unit");
const $catch_content__if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $catch_content__setup__$global_show = /*@__PURE__*/ _fill_global("a5", ($scope) => $catch_content__if($scope, $scope.$.show ? 0 : 1), "show");
const $catch_content__setup = ($scope) => {
	$catch_content__setup__$global_unit($scope);
	$catch_content__setup__$global_show($scope);
};
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__setup);
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
