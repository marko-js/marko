// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a4: "a4;D ;<strong> </strong>",
	a2: "a2",
	a5: [[[["Pb", "a4"]]], ";D l%;<em> </em><!><!>"],
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $wi__input_a__OR__input_b = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_b__closures = /* @__PURE__ */ new Set();
	const $input_a__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.a, (a) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", a, $wg__input_a, $scope0_reason, 1)}</em>`);
			_await($scope2_id, "b", input.b, (b) => {
				const $scope4_id = _scope_id();
				_html(`<strong>${_text_mark($scope4_id, "a", b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</strong>`);
				_scope($scope4_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", 1);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_b__closures, _scope($scope2_id, {}), _client_guard($scope0_reason, 2) && "a0", $wg__input_a);
			$wg__input_a || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", 1);
		$wi__input_a__OR__input_b && _subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
		$wi__input_a__OR__input_b && _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<span>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</span>`);
		_scope($scope3_id, {});
	}, 0, "a2", "a3");
	_html("</main>");
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_b__closures,
		f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_a__closures
	});
}, 1);
