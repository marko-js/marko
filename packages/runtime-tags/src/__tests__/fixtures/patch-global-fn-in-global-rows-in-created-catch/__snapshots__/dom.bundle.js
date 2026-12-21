// tags/fmt-view.marko
const $template = "<em> </em>";
const $input__$global_brand = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(3, ($scope) => _text($scope.a, $scope.c.fn($scope.$.brand))), "brand");
const $input = /*@__PURE__*/ _const(2, $input__$global_brand);

// template.marko
const $for_content__setup = /* @__PURE__ */ _for_closure(0, ($scope) => $input($scope.a, { fn: $scope._.c }), 5);
const $catch_content__fmt = /*@__PURE__*/ _const(2);
const $catch_content__unit = /*@__PURE__*/ _const(1, ($scope) => $catch_content__fmt($scope, $fmt($scope)));
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $for_content__setup);
const $catch_content__setup__$global_list = /*@__PURE__*/ _fill_global("a4", ($scope) => $catch_content__for($scope, [$scope.$.list]), "list");
const $catch_content__setup = ($scope) => {
	$catch_content__unit($scope, "km");
	$catch_content__setup__$global_list($scope);
};
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__setup);
const $fmt = /*@__PURE__*/ _register("a0", ($scope) => (b) => b + $scope.b);
