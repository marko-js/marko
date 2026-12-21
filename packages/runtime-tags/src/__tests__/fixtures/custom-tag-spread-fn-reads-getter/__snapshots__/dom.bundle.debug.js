// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/child.marko/effect/input#0", ($scope) => _attrs_script($scope, "#button/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#button/0", $scope.input);
	$input__script($scope);
});
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)(" b");
function show(getEl) {
	getEl().textContent = "pressed";
}
const $el_getter = /*@__PURE__*/ _el("#div/0");
function $setup($scope) {
	$input($scope["#childScope/1"], { onClick: $onClick($scope) });
}
const $onClick = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
