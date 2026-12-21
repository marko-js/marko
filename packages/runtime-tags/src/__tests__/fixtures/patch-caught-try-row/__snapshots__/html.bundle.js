// template.marko
function check(fail) {
	if (fail) throw new Error("down");
}
_shells({
	a3: "a3;D%b%;<p><!><!></p>",
	a0: "a0",
	a: "a; ;<main></main>",
	a2: [[[[
		"Ta",
		"a3",
		"a0"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0), $cg__input_rows = _client_guard($scope0_reason, 0), $wi__input_rows = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<main>");
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		const $for_content__row_fail__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", row.key, $wg__input_rows, $scope0_reason, 0)}${_text_mark($scope3_id, "b", check(row.fail), $wg__input_rows * 2, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a1", $cg__input_rows);
			_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__row_fail__closures, _scope($scope3_id, { _: $wi__input_rows && _scope_with_id($scope1_id) }), $cg__input_rows && "a1", $wg__input_rows);
			$wg__input_rows || _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`Unavailable ${_text_mark($scope2_id, "a", row.key, $wg__input_rows * 2, $scope0_reason, 0)}`);
			_scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, 0, "a0", "a3");
		_scope($scope1_id, {
			M: row?.key,
			f: $wi__input_rows && _unfilled_if($scope0_reason, 0) && $for_content__row_fail__closures
		});
	}, "key", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
