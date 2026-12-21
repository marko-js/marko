// tags/card.marko
const $template$1 = "<!><!><button class=s>+</button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#1"]];
_shells({
	"__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#1;b%b ;<!><!><button class=s>+</button>",
	"__tests__/tags/card.marko/shell#5": "__tests__/tags/card.marko/shell#5;b%;<!><!><!>",
	"__tests__/tags/card.marko/shell#7": "__tests__/tags/card.marko/shell#7 __tests__/tags/card.marko/subscribe/s#2;D ;<span> </span>"
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_prefix = _client_guard($scope0_reason, 1), $cg__input_sel = _client_guard($scope0_reason, 3), $ui__input_obj = _unfilled_if($scope0_reason, 2), $sg__input_prefix = _server_guard($scope0_reason, 1), $cg__input_obj = _client_guard($scope0_reason, 2), $fg__input_prefix = _filled_guard($scope0_reason, 1), $fg__input_sel = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $s__closures = new Set();
	let $fmt2__closures;
	$fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !$sg__input_prefix);
	let s = 0;
	const fmt = _bind_resume((v) => input.prefix + v, "__tests__/tags/card.marko/fn/$fmt#0", $scope0_id);
	_for_in(input.obj, (k, v) => {
		const $scope1_id = _scope_id(), $fg__input_obj = _filled_guard($scope0_reason, 2);
		$fmt2__closures ||= new Set();
		$fg__input_obj && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 2));
		_if(() => {
			if (k === input.sel) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", fmt(v + s))}</span>`);
				_unfilled_if($scope0_reason, 1) && ($cg__input_prefix || $cg__input_obj || $cg__input_sel) && _patch_subscribe($scope2_id, "__tests__/tags/card.marko/subscribe/fmt#3");
				_patch_render($scope2_id, "__tests__/tags/card.marko/setup/s+fmt+v#10", ((_filled_guard($scope0_reason, 1) ? " ^^fmt" : "") + (_filled_guard($scope0_reason, 2) ? " ^v" : "")).slice(1));
				_subscribe(_unfilled_if($scope0_reason, 1) && $fmt2__closures, _subscribe($s__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/card.marko", "3:26"), "__tests__/tags/card.marko/subscribe/s#2"), $cg__input_prefix && "__tests__/tags/card.marko/subscribe/fmt#3");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/card.marko/shell#7"], $scope0_reason, 0);
		$fg__input_obj && $cg__input_sel && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/v#9", "v");
		$cg__input_sel && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_sel#6");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 3) && k,
			v,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/card.marko", "3:2", {
			"#LoopKey": "3:6",
			v: "3:9"
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/card.marko/shell#5", $scope0_reason, 2);
	_html(`<button class=s>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/card.marko/effect#1");
	$fg__input_sel && $cg__input_obj && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_sel#6", "input_sel");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/s#4", s);
	_scope($scope0_id, {
		input_prefix: input.prefix,
		input_sel: _write_if($scope0_reason, 2) && ($ui__input_obj || _unfilled_if($scope0_reason, 3)) && input.sel,
		s,
		fmt: (!$sg__input_prefix || $ui__input_obj || $fmt2__closures) && fmt,
		"ClosureScopes:s/10": $s__closures,
		"ClosureScopes:fmt/11": _write_if($scope0_reason, 1) && $fmt2__closures
	}, "__tests__/tags/card.marko", 0, {
		input_prefix: ["input.prefix"],
		input_sel: ["input.sel"],
		s: "1:6",
		fmt: "2:8"
	}) || ($fg__input_sel && $ui__input_obj && _patch_write($scope0_id, "PatchMarkedWrite:input_sel", input.sel, !_server_guard($scope0_reason, 3)), $fg__input_prefix && (!$sg__input_prefix || $ui__input_obj || $fmt2__closures) && _patch_write($scope0_id, "PatchMarkedWrite:fmt", fmt, !$sg__input_prefix) && ($cg__input_obj || $cg__input_sel) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/fmt#8", "fmt"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=p>p</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)($walks$1)};${((_w0) => `<!>${_w0}<button class=p>p</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_dyn = _filled_guard($scope0_reason, 3), $fg__input_prefix = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let pre = "a";
	_set_scope_reason(24 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 5 | _updates_from($scope0_reason, 2) << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	card_default({
		obj: input.obj,
		sel: input.sel,
		prefix: input.dyn ? pre : input.prefix
	});
	_patch_child_end();
	_html(`<button class=p>p</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_dyn+input_prefix+pre#2", (($fg__input_dyn ? " input_dyn" : "") + ($fg__input_prefix ? " input_prefix" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/pre#1", pre);
	_scope($scope0_id, {
		input_dyn: input.dyn,
		input_prefix: input.prefix,
		pre,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_dyn: ["input.dyn"],
		input_prefix: ["input.prefix"],
		pre: "1:6"
	}) || ($fg__input_dyn && _patch_write($scope0_id, "PatchMarkedWrite:input_dyn", input.dyn, !_server_guard($scope0_reason, 3)), $fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 4)));
}, 1);
