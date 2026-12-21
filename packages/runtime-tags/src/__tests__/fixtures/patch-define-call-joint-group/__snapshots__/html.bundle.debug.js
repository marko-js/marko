// template.marko
const $Row_content__walks = "D lD l";
const $Row_content__template = "<p> </p><em> </em>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($Row_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($Row_content__walks);
const $setup = [["#childScope/0>"], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko #childScope/0>!__tests__/template.marko/effect#0;${((_w0) => `/${_w0}& b`)($Row_content__walks)};${((_w0) => `${_w0}<button>+</button>`)($Row_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_y = _updates_from($scope0_reason, 0), $wi__input_y = _write_if($scope0_reason, 0), $cg__input_y = _client_guard($scope0_reason, 0), $wg__input_y = _write_guard($scope0_reason, 0), $ui__input_x = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_y__closures = new Set();
	let n = 0;
	const Row = { content: _content("__tests__/template.marko/content#1", ({ a, b }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__b = _filled_guard($scope1_reason, 2), $uf__b = _updates_from($scope1_reason, 2), $wi__b = _write_if($scope1_reason, 2), $wg__b = _write_guard($scope1_reason, 2), $wg__a__OR__b = _write_guard($scope1_reason, 0);
		_html(`<p>${_text_mark($scope1_id, "#text/0", a + b, $wg__a__OR__b, $scope1_reason, 0)}</p><em>${_text_mark($scope1_id, "#text/1", input.y + b, $wg__input_y || $wg__b, ($uf__input_y | $uf__b) << 1, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_y && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_y#2");
		_patch_render($scope1_id, "__tests__/template.marko/setup/input_y+b#4", ((_filled_guard($scope0_reason, 0) ? " ^input_y" : "") + ($fg__b ? " b" : "")).slice(1), ($uf__input_y | $uf__b) << 1, 0);
		!_client_guard($scope1_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/a+b#5", $fg__b && "b", $scope1_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_y__closures, _scope($scope1_id, {
			a: $wi__b && a,
			b: ($wi__input_y || _write_if($scope1_reason, 1)) && b,
			_: ($wi__input_y || $wi__b) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			a: "2:15",
			b: "2:18"
		}), $cg__input_y && "__tests__/template.marko/subscribe/input_y#2", $wg__input_y || $wg__b || $wg__a__OR__b) || $fg__b && _patch_write($scope1_id, "PatchMarkedWrite:b", b, !_server_guard($scope1_reason, 2));
		$wg__input_y || $wg__b || $wg__a__OR__b || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({
		a: n,
		b: input.x
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		input_y: _write_if($scope0_reason, 1) && ($ui__input_x || _unfilled_if($scope0_reason, 0)) && input.y,
		n,
		"ClosureScopes:input_y/7": $wi__input_y && $input_y__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_y: ["input.y"],
		n: "1:6"
	}) || _filled_guard($scope0_reason, 0) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_y", input.y, !_server_guard($scope0_reason, 0));
}, 1);
