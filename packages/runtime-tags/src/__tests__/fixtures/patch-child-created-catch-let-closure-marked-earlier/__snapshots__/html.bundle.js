// tags/panel.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"Ta",
	"b3",
	"b2"
]]];
_shells({
	b10: "b10;D ;<p> </p>",
	b9: "b9 !b5",
	b3: "b3;D ;<p> </p>",
	b2: "b2",
	b: [$setup$1, ";b%b%;<!><!><!><!>"],
	b11: [[[[
		"Ta",
		"b10",
		"b9"
	]]], ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 4), $wg__input_failB = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_failB = _unfilled_if($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	let $input_failB__closures;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "b1", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b0", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "b2", "b3");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			$input_failB__closures ||= /* @__PURE__ */ new Set();
			_try($scope3_id, "a", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "a", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 4)}</p>`);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "b8", $cg__input_failB);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_failB__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope3_id) }), $cg__input_failB && "b8", $wg__input_failB);
				$wg__input_failB || _resume_branch($scope5_id);
			}, void 0, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				let q = input.label;
				_html(`<button class=q>${_text_mark($scope4_id, "b", q)}</button>${_el_mark($scope4_id, "a")}<em>${_text_mark($scope4_id, "c", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
				_script($scope4_id, "b4");
				_script($scope4_id, "b5");
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "b6", $cg__input_label);
				_filled_guard($scope0_reason, 1) && _patch_let($scope4_id, "b7", q);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope4_id, {
					d: q,
					_: _scope_with_id($scope3_id),
					Ci: $wi__input_label && 1
				}), $cg__input_label && "b6");
			}, 0, "b9", "b10");
			_scope($scope3_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["b11"], $scope0_reason, 3);
	_scope($scope0_id, {
		e: input.label,
		h: _write_if($scope0_reason, 3) && ($ui__input_show || $ui__input_failB) && input.failB,
		i: $wi__input_label && $input_label__closures,
		j: $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		k: _write_if($scope0_reason, 4) && ($ui__input_failB || $ui__input_show) && $input_failB__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b12", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xh", input.failB, !_server_guard($scope0_reason, 4)) && _client_guard($scope0_reason, 3) && _patch_subscribers($scope0_id, "b13", "h"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 4) << 7 | _updates_from($scope0_reason, 3) << 9);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		label: input.label,
		failA: input.failA,
		failB: input.failB,
		show: input.show
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
