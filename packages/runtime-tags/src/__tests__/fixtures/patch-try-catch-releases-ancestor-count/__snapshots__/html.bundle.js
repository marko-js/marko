// template.marko
const $setup = [[[
	"Ta",
	"a7",
	"",
	"a4"
]]];
_shells({
	a5: "a5;D ;<em> </em>",
	a6: "a6;D ;<b> </b>",
	a1: "a1",
	a2: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a7: [[[[
		"Ta",
		"a2",
		"a1"
	], ["Pb", "a5"]]], ";b%b%;<!><!><!><!>"],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 1), $wi__input_a__OR__input_b = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_b__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.a, (a) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "a", a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
				_scope($scope5_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0", 1);
			$wi__input_a && _subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "a0", 0);
			$wi__input_a && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`<s>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</s>`);
			_scope($scope4_id, {});
		}, 0, "a1", "a2");
		_await($scope1_id, "b", input.b, (b) => {
			const $scope6_id = _scope_id();
			_html(`<em>${_text_mark($scope6_id, "a", b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
			_scope($scope6_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a3", 1);
		$wi__input_a__OR__input_b && _subscribe(_unfilled_if($scope0_reason, 2) && $input_b__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a3", 0);
		$wi__input_a__OR__input_b && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a4");
	_html("</main>");
	_scope($scope0_id, {
		f: $wi__input_a && _unfilled_if($scope0_reason, 1) && $input_a__closures,
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_b__closures
	});
}, 1);
