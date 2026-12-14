// template.marko
const $setup = [[[
	"Ta",
	"a5",
	"",
	"a2"
]]];
_shells({
	a3: "a3;D ;<span> </span>",
	a4: "a4;D ;<span> </span>",
	a5: [[[["Pa", "a4"], ["Pb", "a3"]]], ";b%b%;<!><!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a__OR__input_b = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_b__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.a, (a) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "a", a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_await($scope1_id, "b", input.b, (b) => {
			const $scope4_id = _scope_id();
			_html(`<span>${_text_mark($scope4_id, "a", b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_a__OR__input_b && _subscribe(_unfilled_if($scope0_reason, 2) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a0", 0), _client_guard($scope0_reason, 2) && "a1", 0);
		$wi__input_a__OR__input_b && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a2");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_a__closures,
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_b__closures
	});
}, 1);
