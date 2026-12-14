// tags/styled.marko
const $template$1 = "<style></style><div class=zChild></div>";
const $setup$2 = [["Q=a"]];
_shells({ c: "c Q=a; ;<style></style><div class=zChild></div>" });
var styled_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`${_style_html(`${_escape_style_value(input.tint, $scope0_id, "a", "--M_c0", $scope0_reason, 0)};`)}${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<div class=zChild></div>`);
	_scope($scope0_id, {});
});

// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" c")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$1)}`]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_tint = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		styled_default({ tint: input.tint });
		_patch_child_end();
		_html(`<p>${_text_mark($scope1_id, "b", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
		_scope($scope1_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 0);
	$fg__input_tint && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.tint }) || $fg__input_tint && $ui__input_items && _patch_write($scope0_id, "xe", input.tint, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
