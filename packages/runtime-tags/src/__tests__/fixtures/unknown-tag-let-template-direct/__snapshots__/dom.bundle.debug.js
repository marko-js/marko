// tags/item.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_label$1 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var item_default = /*@__PURE__*/ _template("__tests__/tags/item.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function pick(framed) {
	return framed ? frame_default : null;
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_framed__OR__input_label = /*@__PURE__*/ _or(5, ($scope) => $dynamicTag($scope, pick($scope.input_framed), ($_) => ({
	item: item_default,
	label: $scope.input_label
})));
const $input_framed = /*@__PURE__*/ _const("input_framed", $input_framed__OR__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_framed__OR__input_label);
const $input = ($scope, input) => {
	$input_framed($scope, input.framed);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

// tags/frame.marko
const $template = "<button>clear</button><section><!></section>";
const $walks = " bD%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__T = /*@__PURE__*/ _or(7, ($scope) => $dynamicTag($scope, $scope.T, ($_) => ({ label: $scope.input_label })));
const $T = /*@__PURE__*/ _let("T/6", $input_label__OR__T);
const $input_item = $T;
const $setup__script = _script("__tests__/tags/frame.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$T($scope, undefined);
}));
const $setup = $setup__script;
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__T);
const $input = ($scope, input) => {
	$input_item($scope, input.item);
	$input_label($scope, input.label);
};
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template, $walks, $setup, $input);
