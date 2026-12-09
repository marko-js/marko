// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"",
	"a8"
]]];
_shells({
	a1: "a1 a10!a4;b%b ;<!><!><button>flip</button>",
	a2: "a2; ;<section></section>",
	a: [$setup, ";b%;<!><!><!>"],
	a3: [[[["Pa", "a1"]]], ";b%;<!><!><!>"],
	a0: "a0 a11;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show__OR__input_start = _write_if($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $ui__input_start = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const on = true;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.start, (start) => {
					const $scope3_id = _scope_id();
					let flip = start;
					const one = "one";
					const two = "two";
					const pick = flip ? two : one;
					_if(() => {
						{
							const $scope5_id = _scope_id();
							_html(`<b>${_text_mark($scope5_id, "a", pick)}</b>`);
							_scope($scope5_id, { _: _scope_with_id($scope3_id) });
							return 0;
						}
					}, $scope3_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
					_html(`<button>flip</button>${_el_mark($scope3_id, "b")}`);
					_script($scope3_id, "a4");
					_patch_write($scope3_id, "wf", one, 1);
					_patch_write($scope3_id, "wg", two, 1);
					!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wf", on);
					_filled_guard($scope0_reason, 2) && _patch_let($scope3_id, "a5", flip);
					_scope($scope3_id, {
						f: one,
						g: two
					});
				}, 1, 0, 0, 0, $scope0_reason, 2);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a6", 1);
				$wi__input_show__OR__input_start && _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 2) && "a6", 0);
				$wi__input_show__OR__input_start && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a3"], $scope0_reason, 1);
		_html(`</section>${_el_mark($scope1_id, "a", $wg__input_show)}`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a7", $cg__input_show);
		$wi__input_show__OR__input_start && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a7", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_start && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a8");
	$ui__input_show && _patch_write($scope0_id, "wf", on, 1);
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_start) && input.start,
		f: $ui__input_show && on,
		h: _write_if($scope0_reason, 2) && ($ui__input_start || $ui__input_show) && $input_start__closures,
		g: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a9", "e");
}, 1);
