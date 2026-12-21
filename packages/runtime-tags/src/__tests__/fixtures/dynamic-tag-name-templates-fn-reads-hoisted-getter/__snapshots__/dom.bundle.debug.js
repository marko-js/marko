// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input_onPress();
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_onPress($scope, input.onPress);
const $input_onPress = /*@__PURE__*/ _const("input_onPress");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _hoist("#div/0", "BranchScopes:#text/0");
const $if = /*@__PURE__*/ _if("#text/0", "<div></div>", " ");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show = ($scope, input_show) => {
	$if($scope, input_show ? 0 : 1);
	$dynamicTag($scope, input_show && child_default, ($_) => ({ onPress: $onPress($scope) }));
};
const $input = ($scope, input) => $input_show($scope, input.show);
const $onPress = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onPress#0"] = $onPress;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
