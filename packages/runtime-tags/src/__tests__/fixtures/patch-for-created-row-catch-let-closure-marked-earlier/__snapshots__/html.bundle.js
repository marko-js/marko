// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a10: "a10;D ;<p> </p>",
	a9: "a9 !a5",
	a3: "a3;D ;<p> </p>",
	a2: "a2",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a11: [[[[
		"Ta",
		"a10",
		"a9"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 1), $wg__input_failA = _write_guard($scope0_reason, 1), $cg__input_ids = _client_guard($scope0_reason, 2), $wg__input_ids = _write_guard($scope0_reason, 2), $wi__input_ids = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_failA = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "a1", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</i>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a0", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "a2", "a3");
	_for_of(input.ids, (id) => {
		const $scope3_id = _scope_id();
		const $for_content__id__closures = /* @__PURE__ */ new Set();
		_try($scope3_id, "a", () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "a", id > 1 ? boom("b") : "ok", $wg__input_ids, $scope0_reason, 2)}</p>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope5_id, "a8", $cg__input_ids);
			_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__id__closures, _scope($scope5_id, { _: $wi__input_ids && _scope_with_id($scope3_id) }), $cg__input_ids && "a8", $wg__input_ids);
			$wg__input_ids || _resume_branch($scope5_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			let q = input.label;
			_html(`<button class=q>${_text_mark($scope4_id, "b", q)}</button>${_el_mark($scope4_id, "a")}<em>${_text_mark($scope4_id, "c", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
			_script($scope4_id, "a4");
			_script($scope4_id, "a5");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "a6", $cg__input_label);
			_filled_guard($scope0_reason, 0) && _patch_let($scope4_id, "a7", q);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope4_id, {
				d: q,
				_: _scope_with_id($scope3_id),
				Ch: $wi__input_label && 1
			}), $cg__input_label && "a6");
		}, 0, "a9", "a10");
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			j: $wi__input_ids && _unfilled_if($scope0_reason, 2) && $for_content__id__closures
		});
	}, (id) => `${id}`, $scope0_id, "b", 1, 1, 1, 0, 0, "a11", $scope0_reason, 2);
	_scope($scope0_id, {
		e: input.label,
		h: $wi__input_label && $input_label__closures,
		i: $wi__input_failA && _unfilled_if($scope0_reason, 1) && $input_failA__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a12", "e");
}, 1);
