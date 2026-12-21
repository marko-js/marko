// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input#0 input"), ($scope) => {
	if ($scope.input.read !== $scope.input.api.read) {
		throw new Error("Expected both references to read to match");
	}
	console.log($scope.input.read());
});
const $input$1 = /*@__PURE__*/ _const("input", $input__script);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input$1);

// template.marko
const $template = "";
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("");
const $setup = ($_) => {};
const $read2 = ($scope, read) => $input$1($scope["#childScope/0"], {
	read,
	api: { read }
});
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => $read2($scope, $read($scope)));
const $input = ($scope, input) => $input_label($scope, input.label);
const $read = ($scope) => () => $scope.input_label;
_resumed[_filled_id("__tests__/template.marko/fn/$read#0 input_label")] = $read;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
