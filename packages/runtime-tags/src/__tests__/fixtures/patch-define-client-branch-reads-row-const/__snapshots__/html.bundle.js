// tags/child.marko
const $D_content__walks = "b%c";
const $D_content__template = "<!><!><!>";
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b3: `b3 a>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($D_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($D_content__template)}`,
	b2: "b2;D ;<span> </span>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items__OR__input_v = _client_guard($scope0_reason, 0), $wg__input_items__OR__input_v = _write_guard($scope0_reason, 0), $wi__input_items__OR__input_v = _write_if($scope0_reason, 0), $cg__input_on = _client_guard($scope0_reason, 4), $wi__input_items = _write_if($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 2), $fg__input_v = _filled_guard($scope0_reason, 3), $fg__input_on = _filled_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 4), $ui__input_items__OR__input_v = _unfilled_if($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 2);
		const $for_content__v__closures = /* @__PURE__ */ new Set();
		$fg__input_items && _unfilled_if($scope0_reason, 3) && _patch_write($scope1_id, "xc", item, !_server_guard($scope0_reason, 2));
		const v = `${item}${input.v}!`;
		_filled_guard($scope0_reason, 0) && $ui__input_on && _patch_write($scope1_id, "xe", v, !_server_guard($scope0_reason, 0)) && $cg__input_on && _patch_subscribers($scope1_id, "b0", "e");
		const D = { content: _content("b4", ({ on }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wi__on = _write_if($scope2_reason, 0);
			_if(() => {
				if (on) {
					const $scope3_id = _scope_id();
					_html(`<span>${_text_mark($scope3_id, "a", v, $wg__input_items__OR__input_v, $scope0_reason, 0)}</span>`);
					$cg__input_items__OR__input_v && _patch_render($scope3_id, "b1");
					_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__v__closures, _scope($scope3_id, { _: ($wi__input_items__OR__input_v || $wi__on) && _scope_with_id($scope2_id) }), $cg__input_items__OR__input_v && "b1", $wg__input_items__OR__input_v);
					$wg__input_items__OR__input_v || _resume_branch($scope3_id);
					return 0;
				}
			}, $scope2_id, "a", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["b2"], $scope2_reason, 0);
			($wi__input_items__OR__input_v || $wi__on) && _scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, $scope1_id) };
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		D.content({ on: input.on });
		_patch_child_end();
		$cg__input_on && _patch_render($scope1_id, "b5");
		_patch_render($scope1_id, "b6", ((_filled_guard($scope0_reason, 3) ? " ^e" : "") + ($fg__input_items ? " c" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			c: _write_if($scope0_reason, 3) && $ui__input_items__OR__input_v && item,
			e: _write_if($scope0_reason, 4) && ($ui__input_on || $ui__input_items__OR__input_v) && v,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			i: $wi__input_items__OR__input_v && $for_content__v__closures,
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b3", $scope0_reason, 2);
	$fg__input_v && $cg__input_items && _patch_render($scope0_id, "b7", "e");
	$fg__input_on && $cg__input_items && _patch_render($scope0_id, "b5", "f");
	_scope($scope0_id, {
		e: $wi__input_items && _unfilled_if($scope0_reason, 0) && input.v,
		f: $wi__input_items && ($ui__input_items || _unfilled_if($scope0_reason, 4)) && input.on
	}) || ($fg__input_v && $ui__input_items && _patch_write($scope0_id, "xe", input.v, !_server_guard($scope0_reason, 3)), $fg__input_on && $ui__input_items && _patch_write($scope0_id, "xf", input.on, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>toggle</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(536 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 1) << 7));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	child_default({
		v: input.v,
		items: input.items,
		on
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", on);
	_scope($scope0_id, {
		g: on,
		b: _existing_scope($childScope)
	});
}, 1);
