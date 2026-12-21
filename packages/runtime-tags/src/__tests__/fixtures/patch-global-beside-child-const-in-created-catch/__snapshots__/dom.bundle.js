// tags/unit-view.marko
const $template = "<em> </em>";
const $unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("b0", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope.a, $scope.$.brand + $scope.b)), "brand"));
function $setup($scope) {
	$unit($scope, "km");
}

// template.marko
const $catch_content__setup = ($scope) => $setup($scope.a);
const $catch_content = _content$1("a1", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content__setup);
