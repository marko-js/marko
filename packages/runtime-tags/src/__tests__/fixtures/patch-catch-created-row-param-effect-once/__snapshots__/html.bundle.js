// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b5"
]]];
_shells({
	b4: "b4;D ;<p> </p>",
	b5: "b5",
	b: [$setup$1, ";b%;<!><!><!>"],
	b3: "b3;D ;<em> </em>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_items = _client_guard($scope0_reason, 1), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $sg__input_items = _server_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "b7", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope3_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b7", $wg__input_error);
		$wg__input_error || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", err.message, 1, 4, 0)}</b>`);
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
			$fg__input_items && _patch_write($scope2_id, "xc", item, !$sg__input_items);
			_html(`<em>${_text_mark($scope2_id, "a", item, $wg__input_items, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1");
			_script($scope2_id, "b0", $wg__input_items, ($fg__input_items || $fg__input_label) && ($cg__input_label || $cg__input_items ? 2 : 1), (($fg__input_label ? " ^^e" : "") + ($fg__input_items ? " c" : "")).slice(1), "b2", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				c: item,
				_: _scope_with_id($scope1_id)
			}), $cg__input_label && "b1", $wg__input_items);
		}, 0, $scope1_id, "b", 1, 1, 1, 0, 0, "b3", $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b6", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_items && "b6");
	}, 0, "b5", "b4");
	_scope($scope0_id, {
		d: input.items,
		e: input.label,
		h: _write_if($scope0_reason, 2) && $input_label__closures,
		g: _write_if($scope0_reason, 1) && $input_items__closures,
		i: $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.items, !$sg__input_items) && _patch_subscribers($scope0_id, "b8", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b9", "e"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(38 | (_updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 0) << 7));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error,
		items: input.items
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		g: label,
		b: _existing_scope($childScope)
	});
}, 1);
