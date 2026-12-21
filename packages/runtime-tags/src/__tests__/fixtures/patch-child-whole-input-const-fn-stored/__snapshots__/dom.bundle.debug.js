// tags/card.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
function pick(input) {
	return input.fn;
}
const $g__script = _script_patch(_filled_id("__tests__/tags/card.marko/effect/g#0 g"), ($scope) => _debug_el_read($scope["#output/0"]).textContent = $scope.g());
const $g = /*@__PURE__*/ _const("g", $g__script);
const $input$1 = ($scope, input) => $g($scope, pick(input));
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
function $setup($scope) {
	/* @__PURE__ */ $setup$1($scope["#childScope/0"]);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => $input$1($scope["#childScope/0"], { fn: $fn($scope) }));
const $input = ($scope, input) => $input_label($scope, input.label);
const $fn = ($scope) => function() {
	return "f:" + $scope.input_label;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_label")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
