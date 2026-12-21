// tags/panel.marko
const $Row_content__walks = "b%c";
const $Row_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=t>t</button>`)($Row_content__template, $Row_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Row_content__walks, $Row_content__walks);
const $setup$1 = [["#childScope/0>", "#childScope/1>"], ["__tests__/tags/panel.marko/effect#0"]];
_shells({
	"__tests__/tags/panel.marko": `__tests__/tags/panel.marko #childScope/0> #childScope/1>!__tests__/tags/panel.marko/effect#0;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Row_content__walks, $Row_content__walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=t>t</button>`)($Row_content__template, $Row_content__template)}`,
	"__tests__/tags/panel.marko/shell#5": "__tests__/tags/panel.marko/shell#5;D ;<p> </p>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $cg__input_b = _client_guard($scope0_reason, 2), $wi__input_a__OR__input_b = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_b__closures = new Set();
	const Row = { content: _content("__tests__/tags/panel.marko/content#1", ({ show }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wi__show = _write_if($scope1_reason, 0);
		_if(() => {
			if (show) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", input.a + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko/subscribe/input_a#2");
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko/subscribe/input_b#3");
				_patch_render($scope2_id, "__tests__/tags/panel.marko/setup/input_a+input_b#8", ((_filled_guard($scope0_reason, 1) ? " ^^input_a" : "") + (_filled_guard($scope0_reason, 2) ? " ^^input_b" : "")).slice(1), $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _scope($scope2_id, { _: ($wi__input_a__OR__input_b || $wi__show) && _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "2:4"), $cg__input_a && "__tests__/tags/panel.marko/subscribe/input_a#2", $wg__input_a__OR__input_b), $cg__input_b && "__tests__/tags/panel.marko/subscribe/input_b#3", $wg__input_a__OR__input_b);
				$wg__input_a__OR__input_b || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko/shell#5"], $scope1_reason, 0);
		($wi__input_a__OR__input_b || $wi__show) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2");
	}, $scope0_id) };
	let t = true;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ show: t });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	Row.content({ show: input.show });
	_patch_child_end();
	_html(`<button class=t>t</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/panel.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/panel.marko/fill/t#4", t);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b,
		t,
		"ClosureScopes:input_a/9": _write_if($scope0_reason, 1) && $input_a__closures,
		"ClosureScopes:input_b/10": _write_if($scope0_reason, 2) && $input_b__closures,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/panel.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		t: "6:6"
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_a#6", "input_a"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko/subscribers/input_b#7", "input_b"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($walks$1, $walks$1)};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 1), $uf__input_show = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = "k";
	_set_scope_reason(38 | ($uf__input_a << 3 | $uf__input_show << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		a: input.a,
		b: n,
		show: input.show
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_a << 3 | _updates_from($scope0_reason, 3) << 5 | $uf__input_show << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	panel_default({
		a: input.a,
		b: input.b,
		show: input.show
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		n,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
