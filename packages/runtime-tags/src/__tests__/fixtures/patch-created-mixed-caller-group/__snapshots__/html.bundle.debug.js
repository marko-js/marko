// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko_1*shell": "__tests__/tags/panel.marko_1*shell;D l ;<p> </p><div></div>",
	"__tests__/tags/panel.marko_2*shell": "__tests__/tags/panel.marko_2*shell;D ;<em> </em>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 2), $cg__input_n = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show__OR__input_n = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_n = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_n = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_n__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_n__closures ||= new Set();
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.n, $wg__input_n, $scope0_reason, 2)}</p><div>`);
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_html(`<em>${_text_mark($scope2_id, "#text/0", input.n, $wg__input_n, $scope0_reason, 2)}</em>`);
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_n#0:4/subscribe", $cg__input_n);
					_subscribe(_unfilled_if($scope0_reason, 2) && $input_n__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_n && _scope_with_id($scope1_id) }, "__tests__/tags/panel.marko", "4:6"), $cg__input_n && "__tests__/tags/panel.marko_2_input_n#0:4/subscribe", $wg__input_n);
					$wg__input_n || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "#div/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/panel.marko_2*shell"], $scope0_reason, 1);
			_html(`</div>${_el_mark($scope1_id, "#div/1", $wg__input_show)}`);
			$cg__input_show && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_show#0:3/setup");
			$cg__input_n && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_n#0:4/setup");
			_scope($scope1_id, { _: $wi__input_show__OR__input_n && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/panel.marko_1*shell"], $scope0_reason, 1);
	$fg__input_n && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/panel.marko_1_input_n#0:4/setup", "input_n");
	_scope($scope0_id, {
		input_n: _write_if($scope0_reason, 1) && ($ui__input_show || $ui__input_n) && input.n,
		"ClosureScopes:input_n/6": _write_if($scope0_reason, 2) && ($ui__input_n || $ui__input_show) && $input_n__closures
	}, "__tests__/tags/panel.marko", 0, { input_n: ["input.n"] }) || $fg__input_n && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_n#4/subscribers", "input_n");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)("b%c")};${((_w0) => `<!>${_w0}<button>+</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_x = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(102 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		n: count + input.x,
		show: input.show
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_x#4_count#6/setup", $fg__input_x && "input_x");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_x: input.x,
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		count: "1:6"
	}) || $fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 0));
}, 1);
