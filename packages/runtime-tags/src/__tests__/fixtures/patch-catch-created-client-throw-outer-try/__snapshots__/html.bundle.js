// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a6",
	"a5"
]]];
_shells({
	a3: "a3 !a0",
	a5: "a5",
	a4: "a4;D ;<p> </p>",
	a6: [[[[
		"Ta",
		"a4",
		"a3"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom("body") : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a2", $cg__input_fail);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope1_id) }), $cg__input_fail && "a2", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			let open = true;
			_html(`<button>toggle</button>${_el_mark($scope4_id, "a")}`);
			_if(() => {
				{
					const $scope5_id = _scope_id();
					_html(`<i>${_escape(boom("catch"))}</i>`);
					_scope($scope5_id, {});
					return 0;
				}
			}, $scope4_id, "b", 1, 1, 0, 0, 1);
			_script($scope4_id, "a0");
			_patch_let($scope4_id, "a1", open);
			_scope($scope4_id, { c: open });
		}, 0, "a3", "a4");
		$wi__input_fail && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {});
	}, 0, "a5", "a6");
	_scope($scope0_id, { e: $wi__input_fail && _unfilled_if($scope0_reason, 0) && $input_fail__closures });
}, 1);
