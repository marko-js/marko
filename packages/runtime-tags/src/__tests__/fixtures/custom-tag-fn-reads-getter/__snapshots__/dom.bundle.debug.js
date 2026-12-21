// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input_onPress();
}));
const $setup$1 = $setup__script;
const $input = ($scope, input) => $input_onPress($scope, input.onPress);
const $input_onPress = /*@__PURE__*/ _const("input_onPress");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _el("#div/0");
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_onPress($scope["#childScope/1"], $onPress($scope));
}
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onPress#0"] = $onPress;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
