// tags/render-effect.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input = /*@__PURE__*/ _const("input", ($scope) => _return($scope, $scope.input.value()));
var render_effect_default = /*@__PURE__*/ _template("__tests__/tags/render-effect.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = "";
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("");
function $setup($scope) {
	$input($scope["#childScope/0"], { value: function() {} });
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
