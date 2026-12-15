// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b7",
	"b6"
]]];
_shells({
	b7: "b7;D ;<p> </p>",
	b6: "b6",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label__OR__input_error = _write_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 2), $ui__input_label__OR__input_error = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : input.label, $wg__input_label__OR__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope2_id, "b3");
		_unfilled_if($scope0_reason, 2) && $cg__input_error && _patch_subscribe($scope2_id, "b4");
		_patch_render($scope2_id, "b5", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_error__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cf: $wi__input_label && 1
		}), $cg__input_label && "b3", $wg__input_label__OR__input_error), $cg__input_error && "b4", $wg__input_label__OR__input_error);
		$wg__input_label__OR__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 1);
		$ui__input_label && _patch_write($scope1_id, "xd", err?.message);
		const text = `${input.label}: ${err.message}`;
		_filled_guard((2 | $uf__input_label) << 1, 0) && _patch_write($scope1_id, "xf", text, !_server_guard((2 | $uf__input_label) << 1, 0));
		_html(`<b>${_text_mark($scope1_id, "a", text, 1, (2 | $uf__input_label) << 1, 0)}</b>`);
		_script($scope1_id, "b0", 1, _filled_guard((2 | $uf__input_label) << 1, 0));
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b1");
		_patch_render($scope1_id, "b2", "d" + (_filled_guard($scope0_reason, 1) ? " ^d" : ""), (2 | $uf__input_label) << 1, 0);
		_subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			d: $ui__input_label && err?.message,
			f: text,
			_: _scope_with_id($scope0_id)
		}), $cg__input_label && "b1");
	}, 0, "b6", "b7");
	_scope($scope0_id, {
		d: input.label,
		e: $wi__input_label && $ui__input_label__OR__input_error && input.error,
		f: $wi__input_label && $input_label__closures,
		g: _write_if($scope0_reason, 2) && $ui__input_label__OR__input_error && $input_error__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b8", "d"), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.error, !_server_guard($scope0_reason, 2)));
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
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
