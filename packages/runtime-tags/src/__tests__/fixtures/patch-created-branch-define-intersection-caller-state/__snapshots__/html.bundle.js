// tags/panel.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
const $template = "<button class=n>+</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b5"]];
_shells({
	b: "b !b5; b%;<button class=n>+</button><!><!>",
	b4: `b4 a> b7;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks)};${$Inner_content__template}`
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 1), $wi__input_x = _write_if($scope0_reason, 1), $wg__input_x = _write_guard($scope0_reason, 1), $cg__input_x = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_x = _server_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__c__closures = /* @__PURE__ */ new Set();
			const c = `${input.x}:`;
			_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xb", c, !$sg__input_x);
			const Inner = { content: _content("b0", ({ k }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason(), $wg__k = _write_guard($scope2_reason, 0);
				_html(`<i>${_text_mark($scope2_id, "a", c + k, $wg__input_x || $wg__k, (1 | $uf__input_x) << 1, 0)}</i>`);
				_unfilled_if((1 | $uf__input_x) << 1, 0) && $cg__input_x && _patch_subscribe($scope2_id, "b1");
				_patch_render($scope2_id, "b2", _filled_guard($scope0_reason, 1) && "^b", (1 | $uf__input_x) << 1, 0);
				_subscribe(_unfilled_if((1 | $uf__input_x) << 1, 0) && $wi__input_x && $if_content__c__closures, _scope($scope2_id, {
					d: $wi__input_x && k,
					_: ($wi__input_x || _write_if($scope2_reason, 0)) && _scope_with_id($scope1_id)
				}), _client_guard((1 | $uf__input_x) << 1, 0) && "b1", $wg__input_x || $wg__k);
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Inner.content({ k: n });
			_patch_child_end();
			$cg__input_x && _patch_render($scope1_id, "b3");
			_scope($scope1_id, {
				b: c,
				_: _scope_with_id($scope0_id),
				j: $wi__input_x && $if_content__c__closures,
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b4"], $scope0_reason, 0);
	_script($scope0_id, "b5");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b3", "f");
	_patch_let($scope0_id, "b6", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.x,
		g: n
	}) || $fg__input_x && $ui__input_show && _patch_write($scope0_id, "xf", input.x, !$sg__input_x);
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)($walks)};${((_w0) => `<button class=x>x</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let x = "a";
	_html(`<button class=x>x</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		x,
		show: input.show
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", x);
	_scope($scope0_id, {
		f: x,
		b: _existing_scope($childScope)
	});
}, 1);
