// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b11",
	"",
	"b8"
]]];
_shells({
	b6: "b6;D ;<p> </p>",
	b5: "b5",
	b10: [[[[
		"Ta",
		"b6",
		"b5"
	]]], ";b%;<!><!><!>"],
	b11: [[[["Pa", "b10"]]], ";b%;<!><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_promise__OR__input_error = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 1), $ui__input_promise__OR__input_error2 = _unfilled_if($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope2_id = _scope_id(), $ui__input_promise__OR__input_error = _unfilled_if($scope0_reason, 0);
			const $await_content__value__closures = /* @__PURE__ */ new Set();
			_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "xc", value, !_server_guard($scope0_reason, 1));
			_try($scope2_id, "a", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "a", input.error ? boom(input.error) : value, $wg__input_promise__OR__input_error, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 3) && $cg__input_error && _patch_subscribe($scope4_id, "b2");
				_unfilled_if($scope0_reason, 1) && $cg__input_promise && _patch_subscribe($scope4_id, "b3");
				_patch_render($scope4_id, "b4", ((_filled_guard($scope0_reason, 3) ? " ^^^f" : "") + (_filled_guard($scope0_reason, 1) ? " ^c" : "")).slice(1), $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__value__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope2_id) }), $cg__input_error && "b2", $wg__input_promise__OR__input_error), $cg__input_promise && "b3", $wg__input_promise__OR__input_error);
				$wg__input_promise__OR__input_error || _resume_branch($scope4_id);
			}, void 0, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}</em>`);
				_script($scope3_id, "b0", $wg__input_label, _filled_guard($scope0_reason, 2));
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "b1", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__input_label && "b1", $wg__input_label);
				$wg__input_label || _resume_branch($scope3_id);
			}, 0, "b5", "b6");
			_scope($scope2_id, {
				c: $wi__input_error && $ui__input_promise__OR__input_error && value,
				j: $wi__input_promise && $ui__input_promise__OR__input_error && $await_content__value__closures
			});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b7", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_promise && "b7", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "b8");
	_scope($scope0_id, {
		e: input.label,
		f: $wi__input_promise && $ui__input_promise__OR__input_error2 && input.error,
		h: _write_if($scope0_reason, 2) && $input_label__closures,
		i: $wi__input_error && $ui__input_promise__OR__input_error2 && $input_error__closures,
		g: $wi__input_promise && $ui__input_promise__OR__input_error2 && $input_promise__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b9", "e"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.error, !_server_guard($scope0_reason, 3)));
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
	_set_scope_reason(32 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 7));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error,
		promise: input.promise
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		g: label,
		b: _existing_scope($childScope)
	});
}, 1);
