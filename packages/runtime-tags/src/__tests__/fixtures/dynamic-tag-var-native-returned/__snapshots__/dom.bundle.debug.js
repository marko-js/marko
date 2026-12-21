// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $inputas_content = _content_resume("__tests__/tags/child.marko/content#1", "child body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputas_content, ($_) => $el);
const $el = _var_resume("__tests__/tags/child.marko/var/el#0", /*@__PURE__*/ _const("el", ($scope) => _return($scope, $scope.el)));
const $input_as = $dynamicTag;
const $input = ($scope, input) => $input_as($scope, input.as);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b1c", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b0${_w0}&b`)("b1c");
const $v__script = _script("__tests__/template.marko/effect/v#1", ($scope) => $scope.v().setAttribute("data-mounted", ""));
const $v = _var_resume("__tests__/template.marko/var/v#0", /*@__PURE__*/ _const("v", $v__script));
function $setup($scope) {
	$input_as($scope["#childScope/0"], "section");
	_var($scope, "#childScope/0", $v);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
