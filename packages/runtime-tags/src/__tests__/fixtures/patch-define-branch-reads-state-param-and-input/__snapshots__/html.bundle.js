// template.marko
const $D_content__walks = "b%b%c";
const $D_content__template = "<!><!><!><!>";
_shells({
	a: `a a>!a9;${((_w0) => `b/${_w0}& D l`)($D_content__walks)};${((_w0) => `<!>${_w0}<button> </button>`)($D_content__template)}`,
	a2: "a2;D ;<span> </span>",
	a3: "a3;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 4), $wg__input_n = _write_guard($scope0_reason, 4), $wi__input_n = _write_if($scope0_reason, 4), $cg__input_n = _client_guard($scope0_reason, 4), $wg__input_n__OR__input_items = _write_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 3), $cg__input_items = _client_guard($scope0_reason, 5), $wi__input_show__OR__input_n__OR__input_items = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_items__closures = /* @__PURE__ */ new Set();
	let s = 0;
	const D = { content: _content("a6", (p) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__p_t = _write_guard($scope1_reason, 0), $wi__p_t = _write_if($scope1_reason, 0);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", p.t + input.n, $wg__input_n || $wg__p_t, (1 | $uf__input_n) << 1, 0)}</span>`);
				_unfilled_if((1 | $uf__input_n) << 1, 0) && ($cg__input_n || $cg__input_show) && _patch_subscribe($scope2_id, "a0");
				_patch_render($scope2_id, "a1", _filled_guard($scope0_reason, 4) && "^^g", (1 | $uf__input_n) << 1, 0);
				_subscribe(_unfilled_if((1 | $uf__input_n) << 1, 0) && $wi__input_n && $input_n__closures, _scope($scope2_id, { _: (_write_if($scope0_reason, 0) || $wi__p_t) && _scope_with_id($scope1_id) }), _client_guard((1 | $uf__input_n) << 1, 0) && "a0", $wg__input_n || $wg__p_t);
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a2"], $scope0_reason, 3);
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", p.t + input.n + item.id, $wg__input_n__OR__input_items || $wg__p_t, (1 | _updates_from($scope0_reason, 1)) << 1, 0)}</em>`);
			_unfilled_if((1 | $uf__input_n) << 1, 0) && ($cg__input_n || $cg__input_items) && _patch_subscribe($scope3_id, "a4");
			_patch_render($scope3_id, "a5", _filled_guard($scope0_reason, 4) && "^^g", (1 | $uf__input_n) << 1, 0);
			_subscribe(_unfilled_if((1 | $uf__input_n) << 1, 0) && $wi__input_n && $input_n__closures, _scope($scope3_id, {
				M: ($wi__input_n || $wi__p_t) && item?.id,
				_: (_write_if($scope0_reason, 1) || $wi__p_t) && _scope_with_id($scope1_id),
				Ck: $wi__input_n && 1
			}), _client_guard((1 | $uf__input_n) << 1, 0) && "a4", $wg__input_n__OR__input_items || $wg__p_t);
		}, "id", $scope1_id, "b", 1, 1, 1, 0, 0, "a3", $scope0_reason, 5);
		$cg__input_show && _patch_render($scope1_id, "a7");
		$cg__input_items && _patch_render($scope1_id, "a8");
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_items__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_show__closures, _scope($scope1_id, {
			e: $wi__input_show__OR__input_n__OR__input_items && p.t,
			_: ($wi__input_show__OR__input_n__OR__input_items || $wi__p_t) && _scope_with_id($scope0_id)
		}), $cg__input_show && "a7"), $cg__input_items && "a8");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	D.content({ t: s });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "c", s)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a9");
	_patch_let($scope0_id, "a11", s);
	_scope($scope0_id, {
		g: input.n,
		i: s,
		k: $wi__input_n && $input_n__closures,
		j: _write_if($scope0_reason, 3) && $input_show__closures,
		l: _write_if($scope0_reason, 5) && $input_items__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.n, !_server_guard($scope0_reason, 4)) && ($cg__input_show || $cg__input_items) && _patch_subscribers($scope0_id, "a10", "g");
}, 1);
