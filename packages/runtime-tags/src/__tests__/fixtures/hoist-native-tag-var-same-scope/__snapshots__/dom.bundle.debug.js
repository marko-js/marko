// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => $scope.input.value().innerHTML = "mounted");
const $input = /*@__PURE__*/ _const("input", $input__script);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}<div></div>${_w1}`)("", "");
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}& /${_w1}&b`)("", "");
const $el_getter = _hoist_resume("__tests__/template.marko/getter/$el#0", "#div/1");
function $setup($scope) {
	$input($scope["#childScope/0"], { value: $el_getter($scope) });
	$input($scope["#childScope/2"], { value: $el_getter($scope) });
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
