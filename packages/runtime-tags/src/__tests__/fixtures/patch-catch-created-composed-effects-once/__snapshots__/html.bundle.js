// tags/rows.marko
const $setup$2 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c2: "c2;D ;<u> </u>"
});
var rows_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of([1, 2], (item) => {
		const $scope1_id = _scope_id(), $fg__input_error = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
		_html(`<u>${_text_mark($scope1_id, "a", item, 0, 0, 0)}</u>`);
		_patch_write($scope1_id, "wc", item, 1);
		_script($scope1_id, "c0", 0, ($fg__input_error || $fg__input_label) && (_client_guard($scope0_reason, 1) || _client_guard($scope0_reason, 2) ? 2 : 1), (($fg__input_error ? " ^d" : "") + ($fg__input_label ? " ^e" : "")).slice(1), "c1", $scope0_reason, 0);
		_scope($scope1_id, {
			c: item,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "c2", 0, 0);
	_scope($scope0_id, {
		d: input.error,
		e: input.label
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.error, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
});

// tags/panel.marko
const $template = "<!><!><!>";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"Ta",
	"b6",
	"b5"
]]];
_shells({
	b6: "b6;D ;<p> </p>",
	b5: [[
		[],
		[],
		["a>", $setup$2]
	]],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 1), $cg__input_content = _client_guard($scope0_reason, 1), $cg__input_error = _client_guard($scope0_reason, 2), $wg__input_error = _write_guard($scope0_reason, 2), $wi__input_error = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_content__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const Message = { content: _content("b0", ({ text }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $wg__text = _write_guard($scope3_reason, 0);
		_html(`<em>${_text_mark($scope3_id, "a", text, $wg__text, $scope3_reason, 0)}</em>`);
		_script($scope3_id, "b1", $wg__text, 1);
		_scope($scope3_id, { d: text }) || _patch_write($scope3_id, "xd", text);
	}, $scope0_id) };
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b4", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b4", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(16 | ((2 | $uf__input_label) << 1 | $uf__input_label << 5));
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		rows_default({
			error: err,
			label: input.label
		});
		_patch_child_end();
		const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
		Message.content({ text: String(err) });
		_patch_child_end();
		_dynamic_tag($scope1_id, "c", input.content, {}, 18, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b2", $cg__input_label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b3", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope),
			b: _existing_scope($childScope2)
		}), $cg__input_label && "b2", $wg__input_content), $cg__input_content && "b3", $wg__input_content);
		$wg__input_content || _resume_branch($scope1_id);
	}, 0, "b5", "b6");
	_scope($scope0_id, {
		d: input.label,
		e: input.content,
		g: _write_if($scope0_reason, 0) && $input_label__closures,
		h: _write_if($scope0_reason, 1) && $input_content__closures,
		i: $wi__input_error && _unfilled_if($scope0_reason, 2) && $input_error__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b7", "d"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b8", "e"));
});

// template.marko
const $setup = [
	[],
	["a3"],
	["b>", $setup$1]
];
_shells({
	a2: "a2 a1",
	a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $label__closures = /* @__PURE__ */ new Set();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error,
		content: _content_resume("a2", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", label)}</i>`);
			_script($scope1_id, "a0");
			_subscribe($label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1");
		}, $scope0_id)
	});
	_patch_child_end();
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", label);
	_scope($scope0_id, {
		f: label,
		g: $label__closures,
		b: _existing_scope($childScope)
	});
}, 1);
