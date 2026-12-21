// template.marko
const $Info_content__walks = "b%c";
const $Info_content__template = "<!><!><!>";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a10",
	"a0"
]]];
_shells({
	a12: "a12;D ;<p> </p>",
	a4: "a4 !a6",
	a10: "a10;D ;<p> </p>",
	a0: "a0",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a14: [[[[
		">a>Ta",
		"a12",
		"a4"
	]]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Info_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Info_content__template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	const $input_failB__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a2", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "a2", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "a0", "a10");
	const Info = { content: _content("a3", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_try($scope3_id, "a", () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "a", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
			$cg__input_failB && _patch_render($scope5_id, "a8");
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope3_id) }), $cg__input_failB && "a8", $wg__input_failB);
			$wg__input_failB || _resume_branch($scope5_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			let q = input.label;
			_html(`<button class=q>${_text_mark($scope4_id, "b", q)}</button>${_el_mark($scope4_id, "a")}<em>${_text_mark($scope4_id, "c", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
			_script($scope4_id, "a5");
			_script($scope4_id, "a6");
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "a7", $cg__input_label);
			_filled_guard($scope0_reason, 1) && _patch_let($scope4_id, "a11", q);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope4_id, {
				d: q,
				_: _scope_with_id($scope3_id),
				Ci: $wi__input_label && 1
			}), $cg__input_label && "a7");
		}, 0, "a4", "a12");
		_scope($scope3_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope6_id = _scope_id();
			const $childScope = _peek_scope_id($scope6_id, "a", 0, 0, $scope0_id);
			Info.content({});
			_patch_child_end($childScope, $scope0_id);
			_scope($scope6_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a14"], $scope0_reason, 4);
	_scope($scope0_id, {
		e: input.label,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.failB,
		i: $wi__input_label && $input_label__closures,
		j: $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		k: _write_if($scope0_reason, 3) && $input_failB__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a9", "e"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xg", input.failB, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 4) && _patch_subscribers($scope0_id, "a13", "g"));
}, 1);
