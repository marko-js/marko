// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<b> </b>";
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l b`)($Inner_content__walks);
const $Box_content__template = /*@__PURE__*/ ((_w0) => `${_w0}<i> </i><button>flip</button>`)($Inner_content__template);
_shells({
	a: "a;b%;<!><!><!>",
	a9: `a9 a>a>a2!a>a4;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_b = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Box = { content: _content("a3", ({ o, a, b }) => {
		const $scope2_id = _scope_id();
		const $Box_content__Y__closures = /* @__PURE__ */ new Set();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		let obj = o;
		const m = obj + "!";
		const w = m + a;
		const Y = m + obj;
		const Inner = { content: _content("a0", ({ z }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason(), $fg__z = _filled_guard($scope3_reason, 0);
			_html(`<b>${_text_mark($scope3_id, "a", Y + z)}</b>`);
			!_client_guard($scope3_reason, 0) && _patch_render($scope3_id, "a1", $fg__z && "d");
			_subscribe($Box_content__Y__closures, _scope($scope3_id, {
				d: z,
				_: _scope_with_id($scope2_id)
			}), "a2") || $fg__z && _patch_write($scope3_id, "xd", z, !_server_guard($scope3_reason, 0));
		}, $scope2_id) };
		_set_scope_reason(_updates_from($scope2_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		Inner.content({ z: b });
		_patch_child_end();
		_html(`<i>${_text_mark($scope2_id, "b", w)}</i><button>flip</button>${_el_mark($scope2_id, "c")}`);
		_script($scope2_id, "a4");
		_patch_render($scope2_id, "a5", $fg__a && "g");
		_filled_guard($scope2_reason, 0) && _patch_let($scope2_id, "a6", obj);
		_scope($scope2_id, {
			g: a,
			n: _write_if($scope2_reason, 2) && Y,
			o: $Box_content__Y__closures,
			a: _existing_scope($childScope)
		}) || $fg__a && _patch_write($scope2_id, "xg", a, 1);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 5);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			Box.content({
				o: input.o,
				a: "A",
				b: input.b
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a7");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a8");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a9"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a7", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "a8", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.b
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 2)), $fg__input_b && $ui__input_show && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 3)));
}, 1);
