// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a4: "a4;D ;<strong> </strong>",
	a5: "a5;D ;<em> </em>",
	a2: "a2",
	a3: [[[["Pa", "a5"], ["Pb", "a4"]]], ";b%b%;<!><!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_first__OR__input_second = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_first__closures = /* @__PURE__ */ new Set();
	const $input_second__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.first, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_await($scope1_id, "b", input.second, (value) => {
			const $scope4_id = _scope_id();
			_html(`<strong>${_text_mark($scope4_id, "a", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</strong>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_first__OR__input_second && _subscribe(_unfilled_if($scope0_reason, 2) && $input_second__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_first__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a0", 0), _client_guard($scope0_reason, 2) && "a1", 0);
		$wi__input_first__OR__input_second && _resume_branch($scope1_id);
	}, void 0, (error) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", error.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {});
	}, 0, "a2", "a3");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_first__closures,
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_second__closures
	});
}, 1);
