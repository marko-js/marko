// template.marko
const $D_content__walks = "b%b%c";
const $D_content__template = "<!><!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button> </button>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($D_content__walks);
const $setup = [["#childScope/0>"], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>!__tests__/template.marko_0;${((_w0) => `b/${_w0}& D l`)($D_content__walks)};${((_w0) => `<!>${_w0}<button> </button>`)($D_content__template)}`,
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<span> </span>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 4), $wg__input_n = _write_guard($scope0_reason, 4), $wi__input_n = _write_if($scope0_reason, 4), $cg__input_n = _client_guard($scope0_reason, 4), $wg__input_n__OR__input_items = _write_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 3), $cg__input_items = _client_guard($scope0_reason, 5), $wi__input_show__OR__input_n__OR__input_items = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_n__closures = new Set();
	const $input_show__closures = new Set();
	const $input_items__closures = new Set();
	let s = 0;
	const D = { content: _content("__tests__/template.marko_1*content", (p) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__p_t = _write_guard($scope1_reason, 0), $wi__p_t = _write_if($scope1_reason, 0);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", p.t + input.n, $wg__input_n || $wg__p_t, (1 | $uf__input_n) << 1, 0)}</span>`);
				_unfilled_if((1 | $uf__input_n) << 1, 0) && ($cg__input_n || $cg__input_show) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_n#0:6/subscribe");
				_patch_render($scope2_id, "__tests__/template.marko_2_input_n#0:6_p_t#1:4/setup", _filled_guard($scope0_reason, 4) && "^^input_n", (1 | $uf__input_n) << 1, 0);
				_subscribe(_unfilled_if((1 | $uf__input_n) << 1, 0) && $wi__input_n && $input_n__closures, _scope($scope2_id, { _: (_write_if($scope0_reason, 0) || $wi__p_t) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4"), _client_guard((1 | $uf__input_n) << 1, 0) && "__tests__/template.marko_2_input_n#0:6/subscribe", $wg__input_n || $wg__p_t);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 3);
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", p.t + input.n + item.id, $wg__input_n__OR__input_items || $wg__p_t, (1 | _updates_from($scope0_reason, 1)) << 1, 0)}</em>`);
			_unfilled_if((1 | $uf__input_n) << 1, 0) && ($cg__input_n || $cg__input_items) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_n#0:6/subscribe");
			_patch_render($scope3_id, "__tests__/template.marko_3_input_n#0:6_p_t#1:4/setup", _filled_guard($scope0_reason, 4) && "^^input_n", (1 | $uf__input_n) << 1, 0);
			_subscribe(_unfilled_if((1 | $uf__input_n) << 1, 0) && $wi__input_n && $input_n__closures, _scope($scope3_id, {
				"#LoopKey": ($wi__input_n || $wi__p_t) && item?.id,
				_: (_write_if($scope0_reason, 1) || $wi__p_t) && _scope_with_id($scope1_id),
				"ClosureSignalIndex:input_n/10": $wi__input_n && 1
			}, "__tests__/template.marko", "6:4", { "#LoopKey": ["item.id", "6:8"] }), _client_guard((1 | $uf__input_n) << 1, 0) && "__tests__/template.marko_3_input_n#0:6/subscribe", $wg__input_n__OR__input_items || $wg__p_t);
		}, "id", $scope1_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 5);
		$cg__input_show && _patch_render($scope1_id, "__tests__/template.marko_1_input_show#0:5/subscribe");
		$cg__input_items && _patch_render($scope1_id, "__tests__/template.marko_1_input_items#0:7/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_items__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_show__closures, _scope($scope1_id, {
			p_t: $wi__input_show__OR__input_n__OR__input_items && p.t,
			_: ($wi__input_show__OR__input_n__OR__input_items || $wi__p_t) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { p_t: ["p.t", "2:11"] }), $cg__input_show && "__tests__/template.marko_1_input_show#0:5/subscribe"), $cg__input_items && "__tests__/template.marko_1_input_items#0:7/subscribe");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	D.content({ t: s });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/2", s)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_s#8/fill", s);
	_scope($scope0_id, {
		input_n: input.n,
		s,
		"ClosureScopes:input_n/10": $wi__input_n && $input_n__closures,
		"ClosureScopes:input_show/9": _write_if($scope0_reason, 3) && $input_show__closures,
		"ClosureScopes:input_items/11": _write_if($scope0_reason, 5) && $input_items__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_n: ["input.n"],
		s: "1:6"
	}) || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 4)) && ($cg__input_show || $cg__input_items) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_n#6/subscribers", "input_n");
}, 1);
