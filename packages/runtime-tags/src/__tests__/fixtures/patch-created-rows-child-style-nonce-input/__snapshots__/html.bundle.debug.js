// tags/styled.marko
const $template$1 = "<style>.late { color: red }</style>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/styled.marko": "__tests__/tags/styled.marko; ;<style>.late { color: red }</style>" });
var styled_default = _template("__tests__/tags/styled.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<style${_attr("nonce", input.nonce, $scope0_id, "#style/0", $scope0_reason, 0)}>.late { color: red }</style>${_el_mark($scope0_id, "#style/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/styled.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		styled_default({ nonce: $global$1.cspNonce });
		_patch_child_end();
		_fill_global_subscribe("__tests__/template.marko/global/$global_cspNonce#1", $scope0_id);
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#0", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
