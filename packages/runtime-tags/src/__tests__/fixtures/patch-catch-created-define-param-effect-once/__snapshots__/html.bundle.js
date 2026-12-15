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
	b5: "b5 a>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "b4", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope3_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b4", $wg__input_error);
		$wg__input_error || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const Message = { content: _content("b0", ({ text }) => {
			const $scope2_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 0);
			const $scope2_reason = _scope_reason(), $wg__text = _write_guard($scope2_reason, 0);
			_html(`<em>${_text_mark($scope2_id, "a", text, $wg__text, $scope2_reason, 0)}</em>`);
			_unfilled_if((2 | $uf__input_label) << 1, 0) && _patch_subscribe($scope2_id, "b2");
			_script($scope2_id, "b1", $wg__text, $cg__input_label ? 2 : 1, "d" + ($fg__input_label ? " ^^d" : ""), "b3", (2 | $uf__input_label) << 1, 0);
			_subscribe(_unfilled_if((2 | $uf__input_label) << 1, 0) && $wi__input_label && $input_label__closures, _scope($scope2_id, {
				d: text,
				_: _scope_with_id($scope1_id)
			}), _client_guard((2 | $uf__input_label) << 1, 0) && "b2", $wg__text) || _patch_write($scope2_id, "xd", text);
			$wg__text || _write_guard($scope0_reason, 0) && _resume_branch($scope2_id);
		}, $scope1_id) };
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Message.content({ text: err.message });
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, "b5", "b6");
	_scope($scope0_id, {
		d: input.label,
		f: $wi__input_label && $input_label__closures,
		g: $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b7", "d");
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
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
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
