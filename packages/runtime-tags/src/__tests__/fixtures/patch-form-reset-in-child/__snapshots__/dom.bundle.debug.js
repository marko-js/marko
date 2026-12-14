// tags/save-form.marko
const $template$1 = "<form method=POST action=/save><input name=plain></form>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_plain$1 = /*@__PURE__*/ _const("input_plain", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_plain));
const $input$1 = ($scope, input) => $input_plain$1($scope, input.plain);
var save_form_default = /*@__PURE__*/ _template("__tests__/tags/save-form.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $setup = ($_) => {};
const $input_plain = ($scope, input_plain) => {
	_text($scope["#text/0"], input_plain);
	$input_plain$1($scope["#childScope/1"], input_plain);
};
const $input = ($scope, input) => $input_plain($scope, input.plain);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
