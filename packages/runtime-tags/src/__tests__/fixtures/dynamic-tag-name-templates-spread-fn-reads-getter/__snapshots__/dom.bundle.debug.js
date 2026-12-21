// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => _attrs_script($scope, "#button/0"));
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#button/0", $scope.input);
	$input__script($scope);
});
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _el("#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show = ($scope, input_show) => $dynamicTag($scope, input_show && child_default, ($_) => ({ onClick: $onClick($scope) }));
const $input = ($scope, input) => $input_show($scope, input.show);
const $onClick = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
