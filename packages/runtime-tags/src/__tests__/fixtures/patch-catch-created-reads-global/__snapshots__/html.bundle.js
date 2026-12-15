// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
], [
	"Tb",
	"a9",
	"a8"
]], ["a10"]];
_shells({
	a11: "a11;D ;<i> </i>",
	a8: [[[["Pb", "a11"]]]],
	a12: "a12;D ;<i> </i>",
	a3: [[[["Pb", "a12"]]]],
	a9: "a9;D ;<p> </p>",
	a4: "a4;D ;<p> </p>",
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
	}, 0, "a3", "a4");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.late ? boom("late") : "ok", $wg__input_late, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a7", $cg__input_late);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_late__closures, _scope($scope2_id, { _: $wi__input_late && _scope_with_id($scope0_id) }), $cg__input_late && "a7", $wg__input_late);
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
		_fill_global_subscribe("a5", $scope5_id);
		_fill_global_subscribe("a6", $scope5_id);
		_unfilled_if() && _patch_write($scope5_id, "we", err?.message, 1);
		_scope($scope5_id, { e: (_unfilled_if($scope5_reason, 0) || _unfilled_if()) && err?.message });
	}, 0, "a8", "a9");
	_script($scope0_id, "a10", 0);
	_scope($scope0_id, {
		g: $wi__input_early && _unfilled_if($scope0_reason, 1) && $input_early__closures,
		h: $wi__input_late && _unfilled_if($scope0_reason, 2) && $input_late__closures
	});
}, 1);
