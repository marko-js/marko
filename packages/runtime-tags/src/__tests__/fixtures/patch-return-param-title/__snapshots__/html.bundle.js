// tags/named.marko
_shells({ b: "b;D ;<i> </i>" });
var named_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.p, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	const $return = input.p;
	_scope($scope0_id, {});
	return $return;
});

// tags/tabs.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c0: "c0;D l%;<small> </small><!><!>",
	c2: "c2;b%;<!><!><!>"
});
var tabs_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tab = _write_guard($scope0_reason, 1), $cg__input_sel = _client_guard($scope0_reason, 2), $wi__input_tab__OR__input_sel = _write_if($scope0_reason, 0), $wi__input_tab = _write_if($scope0_reason, 1), $ui__input_tab = _unfilled_if($scope0_reason, 1), $fg__input_sel = _filled_guard($scope0_reason, 2), $cg__input_tab = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.tab, (tab, i) => {
		const $scope1_id = _scope_id(), $ui__input_sel = _unfilled_if($scope0_reason, 2), $fg__input_tab = _filled_guard($scope0_reason, 1);
		$fg__input_tab && $ui__input_sel && _patch_write($scope1_id, "xf", tab?.content, !_server_guard($scope0_reason, 1));
		_html(`<small>${_text_mark($scope1_id, "a", tab.title, $wg__input_tab, $scope0_reason, 1)}</small>`);
		_if(() => {
			if (input.sel % 2 === i) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 1) ? 0 : tab.content, {}, 2, 0, 0, $wg__input_tab, $scope0_reason, 1);
				$cg__input_tab && _patch_render($scope2_id, "c3");
				$wi__input_tab__OR__input_sel && _scope($scope2_id, { _: $wi__input_tab && _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["c2"], $scope0_reason, 0);
		$fg__input_tab && $cg__input_sel && _patch_render($scope1_id, "c3", "f");
		$cg__input_sel && _patch_render($scope1_id, "c1");
		_scope($scope1_id, {
			f: _write_if($scope0_reason, 2) && ($ui__input_sel || _unfilled_if($scope0_reason, 1)) && tab?.content,
			M: $ui__input_sel && i,
			_: $wi__input_tab__OR__input_sel && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "c0", $scope0_reason, 1);
	$fg__input_sel && $cg__input_tab && _patch_render($scope0_id, "c1", "e");
	_scope($scope0_id, { e: $wi__input_tab && ($ui__input_tab || _unfilled_if($scope0_reason, 2)) && input.sel }) || $fg__input_sel && $ui__input_tab && _patch_write($scope0_id, "xe", input.sel, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	[],
	["d>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b1b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!><!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 3), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 3), $cg__input_a = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputonNamed_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on && named_default, { p: input.a }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "a0");
	_var($scope0_id, "b", $inputonNamed_scope, "a0");
	_dynamic_tag($scope0_id, "c", v, {}, 8);
	_set_scope_reason((_return_source(v) | _updates_from($scope0_reason, 1)) << 1 | (_return_source(v) | _updates_from($scope0_reason, 3)) << 3 | _updates_from($scope0_reason, 4) << 5);
	const $childScope = _peek_scope_id($scope0_id, "d", 2);
	tabs_default({
		sel: input.b,
		tab: attrTag({
			title: v ?? input.a,
			content: _content_resume("a1", () => {
				_scope_reason();
				_scope_id();
				_html("x");
			}, $scope0_id)
		})
	});
	_patch_child_end();
	(!_client_guard($scope0_reason, 2) || !$cg__input_a) && _patch_render($scope0_id, "a2", (($fg__input_on ? " g" : "") + ($fg__input_a ? " h" : "")).slice(1), $scope0_reason, 0);
	!$cg__input_a && _patch_render($scope0_id, "a3", $fg__input_a && "h");
	_scope($scope0_id, {
		g: $wi__input_a && _unfilled_if($scope0_reason, 0) && input.on,
		h: input.a,
		k: $wi__input_a && v,
		d: _existing_scope($childScope)
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.on, !_server_guard($scope0_reason, 2)), $fg__input_a && _patch_write($scope0_id, "xh", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
