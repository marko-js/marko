// tags/styled.marko
const $template = "<style>.late { color: red }</style>";
const $setup = [[]];
_shells({ b: "b; ;<style>.late { color: red }</style>" });
var styled_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<style${_attr("nonce", input.nonce, $scope0_id, "a", $scope0_reason, 0)}>.late { color: red }</style>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		styled_default({ nonce: $global$1.cspNonce });
		_patch_child_end();
		_fill_global_subscribe("a0", $scope0_id);
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
