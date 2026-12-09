// template.marko
const $setup = [[[
	"Ta",
	"a6",
	"",
	"a3"
]]];
_shells({
	a5: "a5;D ;<em> </em>",
	a6: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_html("<main>");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.promise, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a2", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a2", 0);
		$wi__input_promise && _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html(`<p>${_text_mark($scope1_id, "a", input.label, $wg__input_label)} ${_text_mark($scope1_id, "b", $global$1.brand, $scope1_page * 2)}</p>`);
		_fill_global_subscribe("a0", $scope1_id, 1);
		$cg__input_label && _patch_render($scope1_id, "a1");
		_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label || $scope1_page);
	}, void 0, "a3");
	_html("</main>");
	_scope($scope0_id, {
		d: input.label,
		f: $wi__input_label && $input_label__closures,
		g: $wi__input_promise && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "d");
}, 1);
