// tags/reader.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $read__script = _script_patch("__tests__/tags/reader.marko_0_read#4 read", ($scope) => _debug_el_read($scope["#output/0"]).textContent = $scope.read());
const $read$1 = /*@__PURE__*/ _const("read", $read__script);
const $input_read = $read$1;
const $input$1 = ($scope, input) => $input_read($scope, input.read);
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
const $setup = ($_) => {};
const $input_title__script = _script_patch("__tests__/template.marko_0_input_title#4 input_title", ($scope) => _debug_el_read($scope["#output/0"]).textContent = $scope.input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$input_read($scope["#childScope/1"], $read($scope));
	$input_title__script($scope);
});
const $input = ($scope, input) => $input_title($scope, input.title);
const $read = ($scope) => function() {
	return $scope.input_title + "!";
};
_bind_resume("__tests__/template.marko_0/read input_title", $read);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
