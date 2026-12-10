// tags/row-text.marko
const $template = "<p> </p>";
const $setup = [[]];
_shells({ b: "b;D ;<p> </p>" });
var row_text_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		row_text_default({ text: item.text });
		_patch_child_end();
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
