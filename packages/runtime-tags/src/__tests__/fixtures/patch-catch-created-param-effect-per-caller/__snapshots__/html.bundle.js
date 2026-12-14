// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b6",
	"b5"
]]];
_shells({
	b6: "b6;D ;<p> </p>",
	b5: "b5",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_name = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_name__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b4", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b4", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 2);
		_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b1", $cg__input_label);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b2");
		_script($scope1_id, "b0", $wg__input_label, ($fg__input_label || $fg__input_name) && ($cg__input_label || $cg__input_name ? 2 : 1), (($fg__input_label ? " ^d" : "") + ($fg__input_name ? " ^e" : "")).slice(1), "b3", $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_name__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b1", $wg__input_label), $cg__input_name && "b2", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "b5", "b6");
	_scope($scope0_id, {
		d: input.label,
		e: input.name,
		g: _write_if($scope0_reason, 1) && $input_label__closures,
		h: _write_if($scope0_reason, 2) && $input_name__closures,
		i: $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b7", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.name, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b8", "e"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=rename>rename</button>${_w0}${_w1}<!>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(10 | $uf__input_error << 7);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		name: "client",
		label,
		error: input.error
	});
	_patch_child_end();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3 | $uf__input_error << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	panel_default({
		name: "server",
		label: input.label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		h: label,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
