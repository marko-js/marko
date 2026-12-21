// tags/pass-on.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/pass-on.marko": "__tests__/tags/pass-on.marko;b%;<!><!><!>" });
var pass_on_default = _template("__tests__/tags/pass-on.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_x = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, [input.x], 1, 0, 1, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/pass-on.marko/setup/input_content+input_x#0", (($fg__input_content ? " input_content" : "") + ($fg__input_x ? " input_x" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_x && input.content,
		input_x: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_x && input.x
	}, "__tests__/tags/pass-on.marko", 0, {
		input_content: ["input.content"],
		input_x: ["input.x"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)), $fg__input_x && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)));
});

// tags/owner.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	["__tests__/tags/owner.marko/effect#0"],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/owner.marko/content#1": "__tests__/tags/owner.marko/content#1",
	"__tests__/tags/owner.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`],
	"__tests__/tags/owner.marko/shell#5": "__tests__/tags/owner.marko/shell#5;D ;<p> </p>"
});
var owner_default = _template("__tests__/tags/owner.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 5), $cg__input_a = _client_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 4), $wi__input_x__OR__input_show__OR__input_a = _write_if($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 3), $ui__input_x = _unfilled_if($scope0_reason, 3), $cg__input_x = _client_guard($scope0_reason, 3), $ui__input_x__OR__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_show__closures = new Set();
	_set_scope_reason($uf__input_x << 1 | $uf__input_x << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	pass_on_default({
		x: input.x,
		content: _content_resume("__tests__/tags/owner.marko/content#1", (x) => {
			const $scope1_reason = _scope_reason(), $wi__x = _write_if($scope1_reason, 0);
			const $scope1_id = _scope_id(), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1);
			$ui__input_show__OR__input_a && _patch_write($scope1_id, "PatchMarkedWrite:x", x);
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_html(`<p>${_text_mark($scope2_id, "#text/0", input.a + x, 1, (2 | $uf__input_a) << 1, 0)}</p>`);
					_unfilled_if($scope0_reason, 5) && ($cg__input_a || $cg__input_x || $cg__input_show) && _patch_subscribe($scope2_id, "__tests__/tags/owner.marko/subscribe/input_a#3");
					_patch_render($scope2_id, "__tests__/tags/owner.marko/setup/input_a+x#8", "^x" + (_filled_guard($scope0_reason, 5) ? " ^^input_a" : ""), (2 | $uf__input_a) << 1, 0);
					_subscribe(_unfilled_if($scope0_reason, 5) && $input_a__closures, _scope($scope2_id, { _: ($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _scope_with_id($scope1_id) }, "__tests__/tags/owner.marko", "2:4"), $cg__input_a && "__tests__/tags/owner.marko/subscribe/input_a#3");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/owner.marko/shell#5"], $scope0_reason, 4);
			$cg__input_show && _patch_render($scope1_id, "__tests__/tags/owner.marko/setup/x#7", "x");
			$cg__input_show && _patch_render($scope1_id, "__tests__/tags/owner.marko/subscribe/input_show#2");
			($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _scope($scope1_id, {
				x: ($ui__input_show__OR__input_a || _unfilled_if($scope0_reason, 5)) && x,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/owner.marko", "1:2", { x: "1:10" }), $cg__input_show && "__tests__/tags/owner.marko/subscribe/input_show#2", $wg__input_show);
			$wg__input_show || ($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/tags/owner.marko/effect#0", 0);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 3) && ($ui__input_x || _unfilled_if($scope0_reason, 4)) && input.show,
		input_a: _write_if($scope0_reason, 0) && ($ui__input_x__OR__input_show || _unfilled_if($scope0_reason, 5)) && input.a,
		"ClosureScopes:input_a/7": _write_if($scope0_reason, 5) && $input_a__closures,
		"ClosureScopes:input_show/6": _write_if($scope0_reason, 4) && $input_show__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/owner.marko", 0, {
		input_show: ["input.show"],
		input_a: ["input.a"]
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 4)) && $cg__input_x && _patch_subscribers($scope0_id, "__tests__/tags/owner.marko/subscribers/input_show#4", "input_show"), _filled_guard($scope0_reason, 5) && $ui__input_x__OR__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 5)) && ($cg__input_x || $cg__input_show) && _patch_subscribers($scope0_id, "__tests__/tags/owner.marko/subscribers/input_a#6", "input_a"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)($walks$1)};${((_w0) => `<!>${_w0}<button>toggle</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_set_scope_reason(638 | (_updates_from($scope0_reason, 1) << 7 | _updates_from($scope0_reason, 0) << 11));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	owner_default({
		show,
		a: input.a,
		x: input.x
	});
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		show,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
