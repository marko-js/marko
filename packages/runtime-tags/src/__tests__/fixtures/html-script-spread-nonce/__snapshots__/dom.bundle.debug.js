// template.marko
const $template = "<script>\n  A\n<\/script>";
const $walks = " b";
function $setup($scope) {
	_attr_nonce($scope, "#script/0");
}
const $input_attrs__script = _script("__tests__/template.marko/effect/input_attrs#0", ($scope) => _attrs_script($scope, "#script/0"));
const $input_attrs = /*@__PURE__*/ _const("input_attrs", ($scope) => {
	_attrs($scope, "#script/0", {
		nonce: $scope.$global.cspNonce,
		type: "magic",
		...$scope.input_attrs
	});
	$input_attrs__script($scope);
});
const $input = ($scope, input) => $input_attrs($scope, input.attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
