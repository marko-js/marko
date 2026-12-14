// tags/styled.marko
const $template$1 = "<style>.x { color: red }</style><p> </p>";
const $walks$1 = " bD l";
const $setup$1 = [["PatchNonce:=#style/0"]];
_shells({ "__tests__/tags/styled.marko": "__tests__/tags/styled.marko PatchNonce:=#style/0; bD ;<style>.x { color: red }</style><p> </p>" });
var styled_default = _template("__tests__/tags/styled.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<style${_attr_nonce()}>.x { color: red }</style><p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/styled.marko", 0);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	styled_default({ label: input.label });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
