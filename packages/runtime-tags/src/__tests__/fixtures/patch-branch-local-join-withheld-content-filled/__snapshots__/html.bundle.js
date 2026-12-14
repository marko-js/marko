// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b1: "b1;D lD ;<em> </em><i> </i>",
	b: "b;b%;<!><!><!>",
	b7: "b7; ;<section></section>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 6), $wg__input_b__OR__input_a = _write_guard($scope0_reason, 0), $wg__input_b = _write_guard($scope0_reason, 5), $cg__input_b = _client_guard($scope0_reason, 5), $wi__input_show__OR__input_b__OR__input_a__OR__input_mode = _write_if($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 4), $sg__input_b = _server_guard($scope0_reason, 5), $ui__input_show__OR__input_b__OR__input_mode = _unfilled_if($scope0_reason, 2), $fg__input_b = _filled_guard($scope0_reason, 5), $fg__input_mode = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_a__OR__input_mode = _unfilled_if($scope0_reason, 1), $ui__input_mode = _unfilled_if($scope0_reason, 7);
			$input_a__closures ||= /* @__PURE__ */ new Set();
			const $if_content__c__closures = /* @__PURE__ */ new Set();
			const c = input.b + "!";
			_filled_guard($scope0_reason, 5) && $ui__input_a__OR__input_mode && _patch_write($scope1_id, "xb", c, !$sg__input_b) && _patch_subscribers($scope1_id, "b0", "b");
			const frag = { content: _content_resume("b1", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`<em>${_text_mark($scope2_id, "a", input.a + c, $wg__input_b__OR__input_a, $scope0_reason, 0)}</em><i>${_text_mark($scope2_id, "b", c, $wg__input_b, $scope0_reason, 5)}</i>`);
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope2_id, "b2");
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "b3", $cg__input_b);
				_patch_render($scope2_id, "b4", ((_filled_guard($scope0_reason, 6) ? " ^^f" : "") + (_filled_guard($scope0_reason, 5) ? " ^b" : "")).slice(1), $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 5) && $if_content__c__closures, _subscribe(_unfilled_if($scope0_reason, 6) && $input_a__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_b__OR__input_a__OR__input_mode && _scope_with_id($scope1_id) }), $cg__input_a && "b2", $wg__input_b__OR__input_a || $wg__input_b), $cg__input_b && "b3", $wg__input_b__OR__input_a || $wg__input_b);
				$wg__input_b__OR__input_a || $wg__input_b || _resume_branch($scope2_id);
			}, $scope1_id) };
			_html("<section>");
			_attr_content("a", $scope1_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 7);
			_html(`</section>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 7))}`);
			$ui__input_mode && _patch_write($scope1_id, "wd", frag.content, 1);
			$cg__input_b && _patch_render($scope1_id, "b5");
			_client_guard($scope0_reason, 7) && _patch_render($scope1_id, "b6");
			_scope($scope1_id, {
				b: _write_if($scope0_reason, 1) && ($ui__input_a__OR__input_mode || _unfilled_if($scope0_reason, 0) || _unfilled_if($scope0_reason, 5)) && c,
				d: $ui__input_mode && frag.content,
				_: $wi__input_show__OR__input_b__OR__input_a__OR__input_mode && _scope_with_id($scope0_id),
				k: _write_if($scope0_reason, 5) && $if_content__c__closures
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["b7"], $scope0_reason, 4);
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "b5", "e");
	$fg__input_mode && $cg__input_show && _patch_render($scope0_id, "b9", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.b,
		f: _write_if($scope0_reason, 2) && ($ui__input_show__OR__input_b__OR__input_mode || _unfilled_if($scope0_reason, 0)) && input.a,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 7)) && input.mode,
		i: _write_if($scope0_reason, 6) && $input_a__closures
	}) || ($fg__input_b && $ui__input_show && _patch_write($scope0_id, "xe", input.b, !$sg__input_b), _filled_guard($scope0_reason, 6) && $ui__input_show__OR__input_b__OR__input_mode && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 6)) && _patch_subscribers($scope0_id, "b8", "f"), $fg__input_mode && $ui__input_show && _patch_write($scope0_id, "xg", input.mode, !_server_guard($scope0_reason, 7)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)("b%c", "b%c")};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=m>m</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	let m = false;
	_set_scope_reason(41454 | ($uf__input_show << 9 | $uf__input_x << 11));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	child_default({
		a: n,
		b: input.x,
		show: input.show,
		mode: m
	});
	_patch_child_end();
	_set_scope_reason(33272 | (_updates_from($scope0_reason, 0) << 1 | $uf__input_show << 9 | $uf__input_x << 11 | _updates_from($scope0_reason, 3) << 13));
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	child_default({
		a: input.y,
		b: input.x,
		show: input.show,
		mode: m
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "c")}<button class=m>m</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", n);
	_patch_let($scope0_id, "a2", m);
	_scope($scope0_id, {
		j: n,
		k: m,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
