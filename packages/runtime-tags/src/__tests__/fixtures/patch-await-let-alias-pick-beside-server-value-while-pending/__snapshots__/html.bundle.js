// template.marko
const $setup = [[[
	"Ta",
	"a5",
	"",
	"a4"
]]];
_shells({
	a8: "a8 !a2;b%b ;<!><!><button>flip</button>",
	a5: "a5; ;<section></section>",
	a: [$setup, ";b%;<!><!><!>"],
	a6: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a11: "a11 a12;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show__OR__input_o__OR__input_a = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $ui__input_o = _unfilled_if($scope0_reason, 3), $ui__input_a = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $wi__input_a = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_o__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const on = true;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.o, (o) => {
					const $scope3_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4);
					let obj = o;
					const m = obj.v ? obj.k : "x";
					const a = input.a + "";
					$fg__input_a && _patch_write($scope3_id, "xi", a, !$sg__input_a);
					const out = m + a;
					_if(() => {
						{
							const $scope5_id = _scope_id();
							_html(`<b>${_text_mark($scope5_id, "a", out)}</b>`);
							_scope($scope5_id, { _: _scope_with_id($scope3_id) });
							return 0;
						}
					}, $scope3_id, "a", 1, 0, 1, 0, 0, ["a11"], 0, 0);
					_html(`<button>flip</button>${_el_mark($scope3_id, "b")}`);
					_script($scope3_id, "a2");
					_filled_guard($scope0_reason, 3) && _patch_write($scope3_id, "wh", m, 1);
					!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wg", on);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "a3", $cg__input_a);
					_patch_render($scope3_id, "a10", $fg__input_a && "i");
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope3_id, {
						h: $wi__input_a && m,
						i: a
					}), $cg__input_a && "a3");
				}, 1, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a1", 1);
				$wi__input_show__OR__input_o__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 3) && $input_o__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 3) && "a1", 0);
				$wi__input_show__OR__input_o__OR__input_a && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a6"], $scope0_reason, 2);
		_html(`</section>${_el_mark($scope1_id, "a", $wg__input_show)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a0", $cg__input_show);
		$wi__input_show__OR__input_o__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a0", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_o__OR__input_a && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a4");
	$ui__input_show && _patch_write($scope0_id, "wg", on, 1);
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_o) && input.o,
		f: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		g: $ui__input_show && on,
		j: $wi__input_a && ($ui__input_a || $ui__input_show) && $input_a__closures,
		i: _write_if($scope0_reason, 3) && ($ui__input_o || $ui__input_show) && $input_o__closures,
		h: $wi__input_show && $ui__input_show && $input_show__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !$sg__input_a) && $cg__input_show && _patch_subscribers($scope0_id, "a9", "f"));
}, 1);
