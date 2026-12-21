// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input_item_onPress();
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_item($scope, input.item);
const $input_item = ($scope, input_item) => $input_item_onPress($scope, input_item?.onPress);
const $input_item_onPress = /*@__PURE__*/ _const("input_item_onPress");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = _el_resume("__tests__/template.marko/getter/el#0", "#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show = ($scope, input_show) => $dynamicTag($scope, input_show && child_default, ($_) => ({ item: attrTag({ onPress: $onPress($scope) }) }));
const $input = ($scope, input) => $input_show($scope, input.show);
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onPress#1"] = $onPress;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
