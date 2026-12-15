// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"a1"
], ["Pb", "a10"]]];
_shells({
	a6: "a6;D ;<span> </span>",
	a7: "a7;D ;<p> </p>",
	a8: "a8;D ;<b> </b>",
	a1: "a1",
	a9: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a10: [[[[
		"Tb",
		"a9",
		"",
		"a4"
	], ["Pa", "a7"]]], ";b%b%;<!><!><!><!>"],
	a2: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 2), $wi__input_d = _write_if($scope0_reason, 5), $wi__input_c__OR__input_d = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_d__closures = /* @__PURE__ */ new Set();
	const $input_c__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.a, (v) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "a", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
			_scope($scope5_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 2) && $input_a__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a0", 0);
		$wi__input_a && _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<em>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</em>`);
		_scope($scope4_id, {});
	}, 0, "a1", "a2");
	_await($scope0_id, "b", input.x, (x) => {
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.c, (c) => {
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "a", c, _write_guard($scope0_reason, 4), $scope0_reason, 4)}</p>`);
			_scope($scope6_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 4);
		_try($scope2_id, "b", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", input.d, (d) => {
				const $scope8_id = _scope_id();
				_html(`<span>${_text_mark($scope8_id, "a", d, _write_guard($scope0_reason, 5), $scope0_reason, 5)}</span>`);
				_scope($scope8_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "a3", 1);
			$wi__input_d && _subscribe(_unfilled_if($scope0_reason, 5) && $input_d__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), _client_guard($scope0_reason, 5) && "a3", 0);
			$wi__input_d && _resume_branch($scope3_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("<i>loading</i>");
		}, void 0, "a4");
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a5", 1);
		$wi__input_c__OR__input_d && _subscribe(_unfilled_if($scope0_reason, 4) && $input_c__closures, _scope($scope2_id, {}), _client_guard($scope0_reason, 4) && "a5", 0);
		$wi__input_c__OR__input_d && _resume_branch($scope2_id);
	}, 1, 0, 1, 0, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		i: $wi__input_a && _unfilled_if($scope0_reason, 2) && $input_a__closures,
		k: $wi__input_d && _unfilled_if($scope0_reason, 5) && $input_d__closures,
		j: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_c__closures
	});
}, 1);
