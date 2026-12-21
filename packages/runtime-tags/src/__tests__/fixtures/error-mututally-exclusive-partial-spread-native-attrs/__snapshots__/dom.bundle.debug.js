// template.marko
const $template = "<input>";
const $walks = " b";
const $attrs2__script = _script("__tests__/template.marko/effect/attrs#1", ($scope) => _attrs_script($scope, "#input/0"));
const $attrs2 = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#input/0", {
		type: "checkbox",
		checkedValue: 1,
		...$scope.attrs
	}, _controllable_input);
	$attrs2__script($scope);
});
function $setup($scope) {
	$attrs2($scope, { checkedChange: $attrs });
}
function $attrs() {}
_resumed["__tests__/template.marko/fn/$attrs#0"] = $attrs;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);
