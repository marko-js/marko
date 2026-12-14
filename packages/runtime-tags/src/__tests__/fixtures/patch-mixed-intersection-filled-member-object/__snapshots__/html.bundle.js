// tags/panel.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: "b2; b ;<div></div><span></span>",
	b3: "b3;D ;<i> </i>",
	b1: "b1;D ;<em> </em>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 4), $wg__input_b = _write_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 5), $ui__input_b__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 5), $cg__input_a = _client_guard($scope0_reason, 6), $wg__input_b__OR__input_a = _write_guard($scope0_reason, 1), $wi__input_b__OR__input_show__OR__input_a = _write_if($scope0_reason, 3), $wi__input_b__OR__input_show = _write_if($scope0_reason, 0), $ui__input_b__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 2), $wi__input_b = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $b__closures;
	let $input_a__closures;
	const b = { value: input.b };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$b__closures ||= /* @__PURE__ */ new Set();
			$input_a__closures ||= /* @__PURE__ */ new Set();
			_html("<div>");
			_if(() => {
				if (input.show) {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", JSON.stringify(b), $wg__input_b, $scope0_reason, 4)}</em>`);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "b0", $cg__input_b);
					_subscribe(_unfilled_if($scope0_reason, 4) && $b__closures, _scope($scope3_id, {
						_: $wi__input_b__OR__input_show && _scope_with_id($scope1_id),
						Cj: $wi__input_b && 1
					}), $cg__input_b && "b0", $wg__input_b);
					$wg__input_b || _resume_branch($scope3_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["b1"], $scope0_reason, 5);
			_html(`</div>${_el_mark($scope1_id, "a", $wg__input_show)}<span>`);
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_html(`<i>${_text_mark($scope2_id, "a", input.a + ":" + JSON.stringify(b), $wg__input_b__OR__input_a, $scope0_reason, 1)}</i>`);
					_unfilled_if($scope0_reason, 6) && ($cg__input_a || $cg__input_show) && _patch_subscribe($scope2_id, "b4");
					_unfilled_if($scope0_reason, 4) && ($cg__input_b || $cg__input_show) && _patch_subscribe($scope2_id, "b5");
					_patch_render($scope2_id, "b6", ((_filled_guard($scope0_reason, 6) ? " ^^f" : "") + (_filled_guard($scope0_reason, 4) ? " ^^g" : "")).slice(1), $scope0_reason, 1);
					_subscribe(_unfilled_if($scope0_reason, 4) && $b__closures, _subscribe(_unfilled_if($scope0_reason, 6) && $input_a__closures, _scope($scope2_id, { _: $wi__input_b__OR__input_show__OR__input_a && _scope_with_id($scope1_id) }), $cg__input_a && "b4", $wg__input_b__OR__input_a), $cg__input_b && "b5", $wg__input_b__OR__input_a);
					$wg__input_b__OR__input_a || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "b", 1, $wg__input_show, 1, 0, 0, ["b3"], $scope0_reason, 5);
			_html(`</span>${_el_mark($scope1_id, "b", $wg__input_show)}`);
			$cg__input_show && _patch_render($scope1_id, "b7");
			$wi__input_b__OR__input_show__OR__input_a && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 5);
	_scope($scope0_id, {
		f: $wi__input_b__OR__input_show && ($ui__input_b__OR__input_show || $ui__input_b__OR__input_a) && input.a,
		g: _write_if($scope0_reason, 2) && ($ui__input_show__OR__input_a || $ui__input_b__OR__input_a || _unfilled_if($scope0_reason, 4)) && b,
		j: $wi__input_b && ($ui__input_b__OR__input_a || $ui__input_show) && $b__closures,
		i: _write_if($scope0_reason, 6) && ($ui__input_b__OR__input_a || $ui__input_show) && $input_a__closures
	}) || (_filled_guard($scope0_reason, 6) && $ui__input_b__OR__input_show && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 6)) && $cg__input_show && _patch_subscribers($scope0_id, "b8", "f"), _filled_guard($scope0_reason, 4) && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xg", b, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "b9", "g"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&%b b`)("b%c")};${((_w0) => `<!>${_w0}<!><button>+</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(8696 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 9 | _updates_from($scope0_reason, 2) << 11));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({
		a: count,
		b: input.x,
		show: input.show
	});
	_patch_child_end();
	_if(() => {}, $scope0_id, "b");
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		h: count,
		a: _existing_scope($childScope)
	});
}, 1);
