// template.marko
const $setup = [[[
	"Ta",
	"a5",
	"a4"
]]];
_shells({
	a7: "a7;D ;<em> </em>",
	a8: "a8;D ;<b> </b>",
	a4: "a4",
	a3: [[[["Pa", "a7"]]], ";b%;<!><!><!>"],
	a2: [[[["Pa", "a8"]]]],
	a5: [[[[
		"Ta",
		"a3",
		"a2"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_value = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_detail__closures = /* @__PURE__ */ new Set();
	const $input_value__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", input.value, (value) => {
				const $scope6_id = _scope_id();
				_html(`<em>${_text_mark($scope6_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
				_scope($scope6_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a1", 1);
			$wi__input_value && _subscribe(_unfilled_if($scope0_reason, 1) && $input_value__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
			$wi__input_value && _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.detail, (detail) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "a", detail, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
				_scope($scope5_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", 1);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_detail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
			_resume_branch($scope2_id);
		}, 0, "a2", "a3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, (err) => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<span>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</span>`);
		_scope($scope4_id, {});
	}, 0, "a4", "a5");
	_html("</main>");
	_scope($scope0_id, {
		d: input.detail,
		f: _write_if($scope0_reason, 0) && $input_detail__closures,
		g: $wi__input_value && _unfilled_if($scope0_reason, 1) && $input_value__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.detail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a6", "d");
}, 1);
