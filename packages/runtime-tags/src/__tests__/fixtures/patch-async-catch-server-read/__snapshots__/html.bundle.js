// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a5: "a5;D ;<em> </em>",
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a2: "a2",
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.promise, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
		$wi__input_promise && _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a0", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, 0, "a2", "a3");
	_html("</main>");
	_scope($scope0_id, {
		d: input.title,
		f: _write_if($scope0_reason, 0) && $input_title__closures,
		g: $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "d");
}, 1);
