// template.marko
const $Box_content__walks = "D l";
const $Box_content__template = "<p> </p>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button>inc</button>`)($Box_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($Box_content__walks);
const $setup = [["#childScope/0>"], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>!__tests__/template.marko_0;${((_w0) => `/${_w0}&%b b`)($Box_content__walks)};${((_w0) => `${_w0}<!><button>inc</button>`)($Box_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1), $wg__input_a = _write_guard($scope0_reason, 1), $cg__input_x = _client_guard($scope0_reason, 2), $ui__input_x = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	let n = 0;
	const Box = { content: _content_resume("__tests__/template.marko_1*content", ({ x }) => {
		const $scope1_id = _scope_id(), $ui__input_a = _unfilled_if($scope0_reason, 1);
		const $scope1_reason = _scope_reason(), $uf__x = _updates_from($scope1_reason, 0), $fg__x = _filled_guard($scope1_reason, 0), $wg__x = _write_guard($scope1_reason, 0);
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.a + x, $wg__input_a || $wg__x, ($uf__input_a | $uf__x) << 1, 0)}</p>`);
		_unfilled_if(($uf__input_a | $uf__x) << 1, 0) && (_client_guard($scope0_reason, 1) || $cg__input_x) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_a#0:5/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:5_x#3/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_a" : "") + ($fg__x ? " x" : "")).slice(1), ($uf__input_a | $uf__x) << 1, 0);
		_subscribe(_unfilled_if(($uf__input_a | $uf__x) << 1, 0) && $wi__input_a && $input_a__closures, _scope($scope1_id, {
			x: $wi__input_a && ($ui__input_a || _unfilled_if($scope1_reason, 0)) && x,
			_: (_write_if($scope0_reason, 0) || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { x: "2:15" }), _client_guard(($uf__input_a | $uf__x) << 1, 0) && "__tests__/template.marko_1_input_a#0:5/subscribe", $wg__input_a || $wg__x) || $fg__x && $ui__input_a && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Box.content({ x: n });
	_patch_child_end();
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 2) ? 0 : Box, { x: input.x }, 9, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2, 0, 0, 0);
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$ui__input_x && _patch_write($scope0_id, "PatchWrite:Box", Box, 1);
	$cg__input_x && _patch_render($scope0_id, "__tests__/template.marko_0_input_x#6_Tag#11/setup");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_a: input.a,
		n,
		Box: $ui__input_x && Box,
		"ClosureScopes:input_a/10": $wi__input_a && $input_a__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		n: "1:6",
		Box: "2:9"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)) && $cg__input_x && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_a#5/subscribers", "input_a");
}, 1);
