// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tb",
	"a9",
	"a0"
], [
	"Tc",
	"a11",
	"a3"
]]];
_shells({
	a11: "a11;D ;<p> </p>",
	a3: "a3 !a5",
	a9: "a9;D ;<p> </p>",
	a0: "a0",
	a: [$setup, ";b%b%b%;<!><!><!><!><!>"],
	a12: "a12 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2), $wi__input_failB = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	const $input_failB__closures = /* @__PURE__ */ new Set();
	_if(() => {
		if (input.fail) {
			const $scope5_id = _scope_id();
			let open = true;
			_if(() => {
				{
					const $scope6_id = _scope_id();
					_html(`<p>${_escape(boom("client"))}</p>`);
					_scope($scope6_id, {});
					return 0;
				}
			}, $scope5_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope5_id, "a13", open);
			_scope($scope5_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a12"], $scope0_reason, 0);
	_try($scope0_id, "b", () => {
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
	}, 0, "a0", "a9");
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a7", $cg__input_failB);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope4_id, { _: $wi__input_failB && _scope_with_id($scope0_id) }), $cg__input_failB && "a7", $wg__input_failB);
		$wg__input_failB || _resume_branch($scope4_id);
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		let q = input.label;
		_html(`<button class=q>${_text_mark($scope3_id, "b", q)}</button>${_el_mark($scope3_id, "a")}<em>${_text_mark($scope3_id, "c", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
		_script($scope3_id, "a4");
		_script($scope3_id, "a5");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a6", $cg__input_label);
		_filled_guard($scope0_reason, 1) && _patch_let($scope3_id, "a10", q);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope3_id, {
			d: q,
			_: _scope_with_id($scope0_id),
			Cj: $wi__input_label && 1
		}), $cg__input_label && "a6");
	}, 0, "a3", "a11");
	_scope($scope0_id, {
		g: input.label,
		j: $wi__input_label && $input_label__closures,
		k: $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		l: $wi__input_failB && _unfilled_if($scope0_reason, 3) && $input_failB__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a8", "g");
}, 1);
