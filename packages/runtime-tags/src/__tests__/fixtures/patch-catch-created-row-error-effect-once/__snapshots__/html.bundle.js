// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b3"
]]];
_shells({
	b3: "b3",
	b4: "b4;D ;<p> </p>",
	b: [$setup$1, ";b%;<!><!><!>"],
	b2: "b2;D ;<em> </em>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_error__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_error = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.error ? boom(input.error) : input.label, $wg__input_error__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_error && _patch_subscribe($scope1_id, "b5");
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "b6");
		_patch_render($scope1_id, "b7", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_error && "b5", $wg__input_error__OR__input_label), $cg__input_label && "b6", $wg__input_error__OR__input_label);
		$wg__input_error__OR__input_label || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_patch_write($scope2_id, "xd", err?.message);
		_for_of([1, 2], (item) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", item, 0, 0, 0)}</em>`);
			_script($scope3_id, "b0", 0);
			_patch_write($scope3_id, "wc", item, 1);
			_patch_render($scope3_id, "b1", "^d");
			_scope($scope3_id, {
				c: item,
				_: _scope_with_id($scope2_id)
			});
		}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "b2", 0, 0);
		_scope($scope2_id, { d: err?.message });
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		d: $wi__input_label && $ui__input_error__OR__input_label && input.error,
		e: $wi__input_error && $ui__input_error__OR__input_label && input.label,
		f: $wi__input_error && $ui__input_error__OR__input_label && $input_error__closures,
		g: $wi__input_label && $ui__input_error__OR__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.error, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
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
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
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
