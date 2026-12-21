// tags/child.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input_onPress();
}));
const $setup$1 = $setup__script;
const $input_item_label = ($scope, input_item_label) => _text($scope["#text/1"], input_item_label);
const $input$1 = ($scope, input) => {
	$input_onPress($scope, input.onPress);
	$input_item($scope, input.item);
};
const $input_onPress = /*@__PURE__*/ _const("input_onPress");
const $input_item = ($scope, input_item) => $input_item_label($scope, input_item?.label);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _el("#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show = ($scope, input_show) => $dynamicTag($scope, input_show && child_default, ($_) => ({
	onPress: $onPress($scope),
	item: attrTag({ label: "x" })
}));
const $input = ($scope, input) => $input_show($scope, input.show);
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onPress#0"] = $onPress;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
