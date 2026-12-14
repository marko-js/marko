// tags/panel.marko
const $Info_content__walks = "D l";
const $Info_content__template = "<p> </p>";
const $template$1 = "<!><!><!><button class=t>t</button>";
const $walks$1 = "b%b%b b";
const $setup$1 = [[], ["__tests__/tags/panel.marko_0"]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko !__tests__/tags/panel.marko_0;b%b%b ;<!><!><!><button class=t>t</button>",
	"__tests__/tags/panel.marko_3*shell": `__tests__/tags/panel.marko_3*shell >#childScope/0>;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Info_content__walks)};${$Info_content__template}`
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 5), $cg__input_a = _client_guard($scope0_reason, 3), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $cg__input_b = _client_guard($scope0_reason, 4), $ui__input_a__OR__input_show = _unfilled_if($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_b__closures = new Set();
	let open = true;
	const Info = { content: _content("__tests__/tags/panel.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.a + ":" + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 3) && ($cg__input_a || $cg__input_show) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_a#0:5/subscribe");
		_unfilled_if($scope0_reason, 4) && ($cg__input_b || $cg__input_show) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_b#0:6/subscribe");
		_patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_a#0:5_input_b#0:6/setup", ((_filled_guard($scope0_reason, 3) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_b" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_a__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "2:2"), $cg__input_a && "__tests__/tags/panel.marko_1_input_a#0:5/subscribe", $wg__input_a__OR__input_b), $cg__input_b && "__tests__/tags/panel.marko_1_input_b#0:6/subscribe", $wg__input_a__OR__input_b);
		$wg__input_a__OR__input_b || _resume_branch($scope1_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, 0, $scope0_id);
			Info.content({});
			_patch_child_end($childScope, $scope0_id);
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/panel.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/panel.marko_3*shell"], $scope0_reason, 5);
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_html(`<div></div>${_el_mark($scope2_id, "#div/0")}`);
			_script($scope2_id, "__tests__/tags/panel.marko_2_input_a#0:5", 1, _filled_guard($scope0_reason, 3));
			$cg__input_a && _patch_render($scope2_id, "__tests__/tags/panel.marko_2_input_a#0:5/setup");
			_scope($scope2_id, {}, "__tests__/tags/panel.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/panel.marko_0");
	$fg__input_a && _patch_render($scope0_id, "__tests__/tags/panel.marko_2_input_a#0:5/setup", "input_a");
	_patch_let($scope0_id, "__tests__/tags/panel.marko_0_open#8/fill", open);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: _write_if($scope0_reason, 1) && ($ui__input_a__OR__input_show || _unfilled_if($scope0_reason, 0)) && input.b,
		open,
		"ClosureScopes:input_a/9": _write_if($scope0_reason, 3) && $input_a__closures,
		"ClosureScopes:input_b/10": _write_if($scope0_reason, 4) && $input_b__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		open: "1:6"
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_a#5/subscribers", "input_a"), _filled_guard($scope0_reason, 4) && $ui__input_a__OR__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_b#6/subscribers", "input_b"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=s>s</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)($walks$1, $walks$1)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=s>s</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let n = "k";
	let s = true;
	_set_scope_reason(2686 | $uf__input_a << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		a: input.a,
		b: n,
		show: s
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | $uf__input_a << 7 | _updates_from($scope0_reason, 4) << 9 | _updates_from($scope0_reason, 5) << 11);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	panel_default({
		a: input.a,
		b: input.b,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}<button class=s>s</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#9/fill", n);
	_patch_let($scope0_id, "__tests__/template.marko_0_s#10/fill", s);
	_scope($scope0_id, {
		n,
		s,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		s: "2:6"
	});
}, 1);
