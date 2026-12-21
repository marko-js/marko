// tags/wrap.marko
const $setup$1 = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a23",
	"a0"
]]];
_shells({
	a23: "a23;D ;<p> </p>",
	a9: "a9",
	a0: [[
		[],
		[],
		["d>", $setup$1]
	]],
	a: [$setup, ";b%;<!><!><!>"],
	a19: "a19;D ;<i> </i>",
	a21: "a21;D ;<u> </u>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_v = _write_guard($scope0_reason, 2), $cg__input_v = _client_guard($scope0_reason, 2), $wg__input_items = _write_guard($scope0_reason, 4), $wi__input_v = _write_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 3), $cg__input_items = _client_guard($scope0_reason, 4), $ui__input_fail__OR__input_msg = _unfilled_if($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 5), $wg__input_fail__OR__input_msg = _write_guard($scope0_reason, 1), $cg__input_msg = _client_guard($scope0_reason, 6), $sg__input_v = _server_guard($scope0_reason, 2), $sg__input_items = _server_guard($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 5), $wi__input_msg = _write_if($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_v__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html(`<p>${_text_mark($scope5_id, "a", input.fail ? boom() : input.msg, $wg__input_fail__OR__input_msg, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 5) && $cg__input_fail && _patch_subscribe($scope5_id, "a13");
		_unfilled_if($scope0_reason, 6) && $cg__input_msg && _patch_subscribe($scope5_id, "a14");
		_patch_render($scope5_id, "a24", ((_filled_guard($scope0_reason, 5) ? " ^g" : "") + (_filled_guard($scope0_reason, 6) ? " ^h" : "")).slice(1), $scope0_reason, 1);
		_subscribe(_unfilled_if($scope0_reason, 6) && $input_msg__closures, _subscribe(_unfilled_if($scope0_reason, 5) && $input_fail__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_fail && "a13", $wg__input_fail__OR__input_msg), $cg__input_msg && "a14", $wg__input_fail__OR__input_msg);
		$wg__input_fail__OR__input_msg || _resume_branch($scope5_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_v2 = _unfilled_if($scope0_reason, 2), $fg__input_v2 = _filled_guard($scope0_reason, 2);
		const $catch_content__w__closures = /* @__PURE__ */ new Set();
		const w = input.v * 10;
		$fg__input_v2 && $ui__input_show && _patch_write($scope1_id, "xe", w, !$sg__input_v);
		_html(`<b>${_text_mark($scope1_id, "a", $global$1.label, 1, 4, 0)}</b>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "a", w, $wg__input_v, $scope0_reason, 2)}</i>`);
				_script($scope2_id, "a5", $wg__input_v, _filled_guard($scope0_reason, 2));
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a6", $cg__input_v);
				$cg__input_v && _patch_render($scope2_id, "a20");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_v__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					Ci: $wi__input_v && 1
				}), $cg__input_v && "a6", $wg__input_v);
				$wg__input_v || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a19"], $scope0_reason, 3);
		_for_of(input.items, (x) => {
			const $scope3_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 4), $fg__input_v = _filled_guard($scope0_reason, 2);
			$fg__input_items && _patch_write($scope3_id, "xc", x, !$sg__input_items);
			_html(`<u>${_text_mark($scope3_id, "a", x, $wg__input_items, $scope0_reason, 4)}</u>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a8");
			_script($scope3_id, "a7", $wg__input_items, ($fg__input_v || $fg__input_items) && ($cg__input_v || $cg__input_items ? 2 : 1), (($fg__input_v ? " ^^d" : "") + ($fg__input_items ? " c" : "")).slice(1), "a22", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_v__closures, _scope($scope3_id, {
				c: x,
				_: _scope_with_id($scope1_id),
				Ci: $wi__input_v && 2
			}), $cg__input_v && "a8", $wg__input_items);
		}, 0, $scope1_id, "c", 1, 1, 1, 0, 0, "a21", $scope0_reason, 4);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "d", 0);
		wrap_default({ content: _content("a9", () => {
			_scope_reason();
			const $scope4_id = _scope_id(), $ui__input_v = _unfilled_if($scope0_reason, 2);
			_html(`<s>${_text_mark($scope4_id, "a", w, $wg__input_v, $scope0_reason, 2)}</s>`);
			_script($scope4_id, "a10", $wg__input_v, _filled_guard($scope0_reason, 2));
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope4_id, "a11", $cg__input_v);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope4_id, "a12", $cg__input_v);
			_subscribe($ui__input_v && $catch_content__w__closures, _subscribe($ui__input_v && $input_v__closures, _scope($scope4_id, {
				_: _scope_with_id($scope1_id),
				Ci: $wi__input_v && 3
			}), $cg__input_v && "a11", $wg__input_v), $cg__input_v && "a12", $wg__input_v);
			$wg__input_v || _resume_branch($scope4_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_fill_global_subscribe("a15", $scope1_id);
		_script($scope1_id, "a1", 1, $fg__input_v2);
		$fg__input_v2 && $cg__input_show && _patch_render($scope1_id, "a20", "e");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a2", $cg__input_v);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a3", $cg__input_show);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a4", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_items__closures, _subscribe($ui__input_show && $input_show__closures, _subscribe($ui__input_v2 && $input_v__closures, _scope($scope1_id, {
			e: $wi__input_show && ($ui__input_show || $ui__input_v2) && w,
			_: _scope_with_id($scope0_id),
			n: $wi__input_v && ($ui__input_v2 || $ui__input_show) && $catch_content__w__closures,
			d: _existing_scope($childScope)
		}), $cg__input_v && "a2"), $cg__input_show && "a3"), $cg__input_items && "a4");
	}, 0, "a0", "a23");
	_scope($scope0_id, {
		d: input.v,
		e: input.show,
		f: input.items,
		g: $wi__input_msg && $ui__input_fail__OR__input_msg && input.fail,
		h: $wi__input_fail && $ui__input_fail__OR__input_msg && input.msg,
		i: $wi__input_v && $input_v__closures,
		j: $wi__input_show && $input_show__closures,
		k: _write_if($scope0_reason, 4) && $input_items__closures,
		l: $wi__input_fail && $ui__input_fail__OR__input_msg && $input_fail__closures,
		m: $wi__input_msg && $ui__input_fail__OR__input_msg && $input_msg__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.v, !$sg__input_v) && _patch_subscribers($scope0_id, "a16", "d"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a17", "e"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xf", input.items, !$sg__input_items) && _patch_subscribers($scope0_id, "a18", "f"), _filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "xg", input.fail, !_server_guard($scope0_reason, 5)), _filled_guard($scope0_reason, 6) && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "xh", input.msg, !_server_guard($scope0_reason, 6)));
}, 1);
