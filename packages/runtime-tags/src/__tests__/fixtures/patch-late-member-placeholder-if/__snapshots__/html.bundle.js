// template.marko
const $setup = [[[
	"Tb",
	"a8",
	"",
	"a3"
]], ["a4"]];
_shells({
	a7: "a7 a1;b%;<!><!><!>",
	a8: [[[["Pa", "a7"]]], ";b%;<!><!><!>"],
	a: [$setup, "; b%;<button>t</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.outer, (a) => {
			const $scope2_id = _scope_id();
			_if(() => {
				{
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "a", input.label, $wg__input_label)}</span>`);
					_client_guard($scope0_reason, 1) && _patch_render($scope3_id, "a0");
					_subscribe($wi__input_label && $input_label__closures, _scope($scope3_id, {}), "a0", $wg__input_label);
					return 0;
				}
			}, $scope2_id, "a", 1, 1, 0, 0, 1);
			_subscribe($open__closures, _scope($scope2_id, {}), "a1");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		f: input.label,
		g: open,
		i: $wi__input_label && $input_label__closures,
		j: $open__closures,
		h: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a5", "f");
}, 1);
