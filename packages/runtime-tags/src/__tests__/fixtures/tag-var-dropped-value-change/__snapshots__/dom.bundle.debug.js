// tags/counter.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => _return($scope, $scope.input_value));
const $input$1 = ($scope, input) => $input_value($scope, input.value);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b1c`)("");
const $x = ($scope, x) => {};
function $setup($scope) {
	$input_value($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $x);
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $input_tag = $dynamicTag;
const $input = ($scope, input) => $input_tag($scope, input.tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
