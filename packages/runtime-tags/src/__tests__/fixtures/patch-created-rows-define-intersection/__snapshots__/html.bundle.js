// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
_shells({
	a: "a !a5; b%;<button>+</button><!><!>",
	a4: `a4 a> a7;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks)};${$Inner_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 2), $wi__input_x = _write_if($scope0_reason, 2), $wg__input_x = _write_guard($scope0_reason, 2), $cg__input_x = _client_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $sg__input_x = _server_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__c__closures = /* @__PURE__ */ new Set();
		const c = `${item.id}${input.x}:`;
		_filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "xd", c, !$sg__input_x);
		const Inner = { content: _content("a0", ({ k }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wg__k = _write_guard($scope2_reason, 0);
			_html(`<i>${_text_mark($scope2_id, "a", c + k, $wg__input_x || $wg__k, (1 | $uf__input_x) << 1, 0)}</i>`);
			_unfilled_if((1 | $uf__input_x) << 1, 0) && $cg__input_x && _patch_subscribe($scope2_id, "a1");
			_patch_render($scope2_id, "a2", _filled_guard($scope0_reason, 2) && "^d", (1 | $uf__input_x) << 1, 0);
			_subscribe(_unfilled_if((1 | $uf__input_x) << 1, 0) && $wi__input_x && $for_content__c__closures, _scope($scope2_id, {
				d: $wi__input_x && k,
				_: ($wi__input_x || _write_if($scope2_reason, 0)) && _scope_with_id($scope1_id)
			}), _client_guard((1 | $uf__input_x) << 1, 0) && "a1", $wg__input_x || $wg__k);
		}, $scope1_id) };
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Inner.content({ k: n });
		_patch_child_end();
		$cg__input_x && _patch_render($scope1_id, "a3");
		_scope($scope1_id, {
			M: _unfilled_if($scope0_reason, 2) && item?.id,
			d: c,
			_: _scope_with_id($scope0_id),
			j: $wi__input_x && $for_content__c__closures,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "b", 1, 1, 1, 0, 0, "a4", $scope0_reason, 1);
	_script($scope0_id, "a5");
	$fg__input_x && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a3", "f");
	_patch_let($scope0_id, "a6", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_items || _unfilled_if($scope0_reason, 2)) && input.x,
		g: n
	}) || $fg__input_x && $ui__input_items && _patch_write($scope0_id, "xf", input.x, !$sg__input_x);
}, 1);
