// template.marko
function boom(m) {
	throw new Error(m);
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a2: "a2",
	a4: "a4;D ;<p> </p>",
	a3: [[[[
		"Ta",
		"a4",
		"",
		"a1"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_err = _client_guard($scope0_reason, 0), $wg__input_err = _write_guard($scope0_reason, 0), $wi__input_err = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_err__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", input.err ? boom(input.err) : "ok", $wg__input_err, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_err);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_err__closures, _scope($scope2_id, { _: $wi__input_err && _scope_with_id($scope1_id) }), $cg__input_err && "a0", $wg__input_err);
			$wg__input_err || _resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("<em>loading</em>");
		}, void 0, "a1");
		$wi__input_err && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<em>caught</em>");
	}, 0, "a2", "a3");
	_scope($scope0_id, { e: $wi__input_err && _unfilled_if($scope0_reason, 0) && $input_err__closures });
}, 1);
