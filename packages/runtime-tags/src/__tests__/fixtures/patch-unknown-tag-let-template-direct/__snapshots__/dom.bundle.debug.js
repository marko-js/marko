// tags/item.marko
const $template$2 = "<em> </em>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_label$2 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$2 = ($scope, input) => $input_label$2($scope, input.label);
var item_default = /*@__PURE__*/ _template("__tests__/tags/item.marko", $template$2, "D l", 0, $input$2);

// tags/frame.marko
const $template$1 = "<button>clear</button><section><!></section>";
const $walks$1 = " bD%l";
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__T = /*@__PURE__*/ _or_setup("__tests__/tags/frame.marko/setup/input_label+T#2", 7, ($scope) => $dynamicTag$1($scope, $scope.T, ($_) => ({ label: $scope.input_label })));
const $T = /*@__PURE__*/ _fill("__tests__/tags/frame.marko/fill/T#1", /*@__PURE__*/ _fill_let("T/6", $input_label__OR__T));
const $input_item = $T;
const $setup__script = _script("__tests__/tags/frame.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$T($scope, undefined);
}));
const $setup$1 = $setup__script;
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__OR__T);
const $input$1 = ($scope, input) => {
	$input_item($scope, input.item);
	$input_label$1($scope, input.label);
};
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/v:item.marko.register-default.js
_resumed["__tests__/tags/item.marko"] = item_default;

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
function pick(framed) {
	return framed ? frame_default : null;
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_framed__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_framed+input_label#0", 5, ($scope) => $dynamicTag($scope, pick($scope.input_framed), ($_) => ({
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
