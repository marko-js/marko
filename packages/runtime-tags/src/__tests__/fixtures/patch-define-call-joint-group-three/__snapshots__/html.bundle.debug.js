// template.marko
const $Row_content__walks = "D lD l";
const $Row_content__template = "<p> </p><em> </em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=n>+</button>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($Row_content__walks);
const $setup = [["#childScope/0>"], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko #childScope/0>!__tests__/template.marko_0;${((_w0) => `/${_w0}& b`)($Row_content__walks)};${((_w0) => `${_w0}<button class=n>+</button>`)($Row_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_y = _updates_from($scope0_reason, 1), $wi__input_y = _write_if($scope0_reason, 1), $cg__input_y = _client_guard($scope0_reason, 1), $wg__input_y = _write_guard($scope0_reason, 1), $ui__input_x = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_y__closures = new Set();
	let n = 0;
	const Row = { content: _content("__tests__/template.marko_1*content", ({ a, b, c }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__b = _filled_guard($scope1_reason, 5), $uf__b = _updates_from($scope1_reason, 5), $fg__c = _filled_guard($scope1_reason, 6), $wg__b = _write_guard($scope1_reason, 5), $wg__a__OR__b__OR__c = _write_guard($scope1_reason, 3);
		_html(`<p>${_text_mark($scope1_id, "#text/0", a + b + c, $wg__a__OR__b__OR__c, $scope1_reason, 3)}</p><em>${_text_mark($scope1_id, "#text/1", input.y + b, $wg__input_y || $wg__b, ($uf__input_y | $uf__b) << 1, 0)}</em>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_y && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_y#0:4/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_y#0:4_b#5/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_y" : "") + ($fg__b ? " b" : "")).slice(1), ($uf__input_y | $uf__b) << 1, 0);
		(!_client_guard($scope1_reason, 5) || !_client_guard($scope1_reason, 6)) && _patch_render($scope1_id, "__tests__/template.marko_1_a#4_b#5_c#7/setup", (($fg__b ? " b" : "") + ($fg__c ? " c" : "")).slice(1), $scope1_reason, 3);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_y__closures, _scope($scope1_id, {
			a: _write_if($scope1_reason, 2) && a,
			b: ($wi__input_y || _write_if($scope1_reason, 1)) && b,
			c: _write_if($scope1_reason, 0) && c,
			_: ($wi__input_y || _write_if($scope1_reason, 5)) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			a: "2:15",
			b: "2:18",
			c: "2:21"
		}), $cg__input_y && "__tests__/template.marko_1_input_y#0:4/subscribe", $wg__input_y || $wg__b || $wg__a__OR__b__OR__c) || ($fg__b && _patch_write($scope1_id, "PatchMarkedWrite:b", b, !_server_guard($scope1_reason, 5)), $fg__c && _patch_write($scope1_id, "PatchMarkedWrite:c", c, !_server_guard($scope1_reason, 6)));
		$wg__input_y || $wg__b || $wg__a__OR__b__OR__c || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(926 | (_updates_from($scope0_reason, 0) << 5 | _updates_from($scope0_reason, 2) << 11 | _updates_from($scope0_reason, 3) << 13));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({
		a: n,
		b: input.x,
		c: input.z
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 2) && ($ui__input_x || _unfilled_if($scope0_reason, 1)) && input.y,
		n,
		"ClosureScopes:input_y/8": $wi__input_y && $input_y__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_y: ["input.y"],
		n: "1:6"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 1));
}, 1);
