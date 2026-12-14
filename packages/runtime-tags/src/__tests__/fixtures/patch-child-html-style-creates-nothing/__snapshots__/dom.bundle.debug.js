// tags/styled.marko
const $template$1 = "<style>.x { color: red }</style><p> </p>";
const $walks$1 = " bD l";
function $setup$1($scope) {
	_attr_nonce($scope, "#style/0");
}
const $input_label$1 = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var styled_default = /*@__PURE__*/ _template("__tests__/tags/styled.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
