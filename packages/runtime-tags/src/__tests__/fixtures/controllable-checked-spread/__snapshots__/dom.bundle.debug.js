// tags/checkbox.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/checkbox.marko/effect/input#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#input/0", {
		type: "checkbox",
		...$scope.input
	}, _controllable_input);
	$input__script($scope);
});
var checkbox_default = /*@__PURE__*/ _template("__tests__/tags/checkbox.marko", $template$1, " b", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b");
const $checked = /*@__PURE__*/ _let("checked/2", ($scope) => {
	$input($scope["#childScope/0"], {
		checked: $scope.checked,
		checkedChange: $checkedChange($scope)
	});
	_text($scope["#text/1"], String($scope.checked));
});
function $setup($scope) {
	$checked($scope, false);
}
const $checkedChange = ($scope) => (_new_checked) => $checked($scope, _new_checked);
_resumed["__tests__/template.marko/fn/$checkedChange#0"] = $checkedChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
