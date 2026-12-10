// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a12",
	"a3"
], [
	"Tb",
	"a11",
	"a7"
]], ["a8"]];
_shells({
	a9: "a9;D ;<i> </i>",
	a7: [[[["Pb", "a9"]]]],
	a10: "a10;D ;<i> </i>",
	a3: [[[["Pb", "a10"]]]],
	a11: "a11;D ;<p> </p>",
	a12: "a12;D ;<p> </p>",
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 1), $wg__input_early = _write_guard($scope0_reason, 1), $cg__input_late = _client_guard($scope0_reason, 2), $wg__input_late = _write_guard($scope0_reason, 2), $wi__input_early = _write_if($scope0_reason, 1), $wi__input_late = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	const $input_late__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a2", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", $global$1.label + " " + err.message, 1, 4, 0)}</b>`);
		_await($scope3_id, "b", $global$1.p, (v) => {
			const $scope4_id = _scope_id();
			_html(`<i>${_text_mark($scope4_id, "a", v, 1, 4, 0)}</i>`);
			_scope($scope4_id, {});
		}, 1);
		_fill_global_subscribe("a0", $scope3_id);
		_fill_global_subscribe("a1", $scope3_id);
		_unfilled_if() && _patch_write($scope3_id, "we", err?.message, 1);
		_scope($scope3_id, { e: (_unfilled_if($scope3_reason, 0) || _unfilled_if()) && err?.message });
	}, 0, "a3");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.late ? boom("late") : "ok", $wg__input_late, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a6", $cg__input_late);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_late__closures, _scope($scope2_id, { _: $wi__input_late && _scope_with_id($scope0_id) }), $cg__input_late && "a6", $wg__input_late);
		$wg__input_late || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope5_reason = _scope_reason();
		const $scope5_id = _scope_id();
		_html(`<b>${_text_mark($scope5_id, "a", $global$1.label + " " + err.message, 1, 4, 0)}</b>`);
		_await($scope5_id, "b", $global$1.p, (v) => {
			const $scope6_id = _scope_id();
			_html(`<i>${_text_mark($scope6_id, "a", v, 1, 4, 0)}</i>`);
			_scope($scope6_id, {});
		}, 1);
		_fill_global_subscribe("a4", $scope5_id);
		_fill_global_subscribe("a5", $scope5_id);
		_unfilled_if() && _patch_write($scope5_id, "we", err?.message, 1);
		_scope($scope5_id, { e: (_unfilled_if($scope5_reason, 0) || _unfilled_if()) && err?.message });
	}, 0, "a7");
	_script($scope0_id, "a8", 0);
	_scope($scope0_id, {
		g: $wi__input_early && _unfilled_if($scope0_reason, 1) && $input_early__closures,
		h: $wi__input_late && _unfilled_if($scope0_reason, 2) && $input_late__closures
	});
}, 1);
