// template.marko
const $Row_content__walks = "D lD l";
const $Row_content__template = "<p> </p><em> </em>";
_shells({ a: `a a>!a4;${((_w0) => `/${_w0}& b`)($Row_content__walks)};${((_w0) => `${_w0}<button class=n>+</button>`)($Row_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_y = _updates_from($scope0_reason, 1), $wi__input_y = _write_if($scope0_reason, 1), $cg__input_y = _client_guard($scope0_reason, 1), $wg__input_y = _write_guard($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_y__closures = /* @__PURE__ */ new Set();
	let n = 0;
	const Row = { content: _content("a0", ({ a, b, c }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__b = _filled_guard($scope1_reason, 5), $uf__b = _updates_from($scope1_reason, 5), $fg__c = _filled_guard($scope1_reason, 6), $wg__b = _write_guard($scope1_reason, 5), $wg__a__OR__b__OR__c = _write_guard($scope1_reason, 3);
		_html(`<p>${_text_mark($scope1_id, "a", a + b + c, $wg__a__OR__b__OR__c, $scope1_reason, 3)}</p><em>${_text_mark($scope1_id, "b", input.y + b, $wg__input_y || $wg__b, ($uf__input_y | $uf__b) << 1, 0)}</em>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_y && _patch_subscribe($scope1_id, "a1");
		_patch_render($scope1_id, "a2", ((_filled_guard($scope0_reason, 1) ? " ^e" : "") + ($fg__b ? " f" : "")).slice(1), ($uf__input_y | $uf__b) << 1, 0);
		(!_client_guard($scope1_reason, 5) || !_client_guard($scope1_reason, 6)) && _patch_render($scope1_id, "a3", (($fg__b ? " f" : "") + ($fg__c ? " h" : "")).slice(1), $scope1_reason, 3);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_y__closures, _scope($scope1_id, {
			e: _write_if($scope1_reason, 2) && a,
			f: ($wi__input_y || _write_if($scope1_reason, 1)) && b,
			h: _write_if($scope1_reason, 0) && c,
			_: ($wi__input_y || _write_if($scope1_reason, 5)) && _scope_with_id($scope0_id)
		}), $cg__input_y && "a1", $wg__input_y || $wg__b || $wg__a__OR__b__OR__c) || ($fg__b && _patch_write($scope1_id, "xf", b, !_server_guard($scope1_reason, 5)), $fg__c && _patch_write($scope1_id, "xh", c, !_server_guard($scope1_reason, 6)));
		$wg__input_y || $wg__b || $wg__a__OR__b__OR__c || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(926 | (_updates_from($scope0_reason, 0) << 5 | _updates_from($scope0_reason, 2) << 11 | _updates_from($scope0_reason, 3) << 13));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Row.content({
		a: n,
		b: input.x,
		c: input.z
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", n);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_x || _unfilled_if($scope0_reason, 1)) && input.y,
		h: n,
		i: $wi__input_y && $input_y__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && $ui__input_x && _patch_write($scope0_id, "xe", input.y, !_server_guard($scope0_reason, 1));
}, 1);
