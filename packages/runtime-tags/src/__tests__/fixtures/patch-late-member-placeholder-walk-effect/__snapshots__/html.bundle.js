// template.marko
const $setup = [[[
	"Tc",
	"a8",
	"",
	"a3"
]], ["a4"]];
_shells({
	a7: "a7;D ;<em> </em>",
	a8: [[[["Pa", "a7"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D lD%;<button> </button><main><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flag = _write_guard($scope0_reason, 0), $wi__input_flag = _write_if($scope0_reason, 0), $wi__input_outer = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_flag__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}<main>`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.outer, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "a", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a2", 1);
		$wi__input_outer && _subscribe(_unfilled_if($scope0_reason, 1) && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a2", 0);
		$wi__input_outer && _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<p>loading</p>");
		_if(() => {
			if (input.flag) {
				const $scope3_id = _scope_id();
				_html("<b>ph</b>");
				_script($scope3_id, "a0", 0);
				$wi__input_flag && _scope($scope3_id, {});
				return 0;
			}
		}, $scope1_id, "a", $wg__input_flag, $wg__input_flag, 0, 0, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
		_subscribe($wi__input_flag && $input_flag__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", $wg__input_flag);
	}, void 0, "a3");
	_html("</main>");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a6", count);
	_scope($scope0_id, {
		f: input.flag,
		h: count,
		i: $wi__input_flag && $input_flag__closures,
		j: $wi__input_outer && _unfilled_if($scope0_reason, 1) && $input_outer__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.flag, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a5", "f");
}, 1);
