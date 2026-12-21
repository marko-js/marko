// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
function itemOf(input) {
	return input.item;
}
const $item = ($scope, item) => $item_onPress($scope, item?.onPress);
const $item_onPress = /*@__PURE__*/ _const("item_onPress");
const $input = ($scope, input) => $item($scope, itemOf(input));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.item_onPress();
}));
const $setup$1 = $setup__script;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = _el_resume("__tests__/template.marko/getter/el#0", "#div/0");
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input($scope["#childScope/1"], { item: attrTag({ onPress: $onPress($scope) }) });
}
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onPress#1"] = $onPress;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
