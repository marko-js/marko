// tags/named.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/named.marko": "^__tests__/tags/named.marko;D ;<i> </i>" });
var named_default = _template("__tests__/tags/named.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.p, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	const $return = input.p;
	_scope($scope0_id, {}, "__tests__/tags/named.marko", 0);
	return $return;
});

// tags/tabs.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/tabs.marko": "__tests__/tags/tabs.marko;b%;<!><!><!>",
	"__tests__/tags/tabs.marko/shell#0": "__tests__/tags/tabs.marko/shell#0;D l%;<small> </small><!><!>",
	"__tests__/tags/tabs.marko/shell#2": "__tests__/tags/tabs.marko/shell#2;b%;<!><!><!>"
});
var tabs_default = _template("__tests__/tags/tabs.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tab = _write_guard($scope0_reason, 1), $cg__input_sel = _client_guard($scope0_reason, 2), $wi__input_tab__OR__input_sel = _write_if($scope0_reason, 0), $wi__input_tab = _write_if($scope0_reason, 1), $ui__input_tab = _unfilled_if($scope0_reason, 1), $fg__input_sel = _filled_guard($scope0_reason, 2), $cg__input_tab = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.tab, (tab, i) => {
		const $scope1_id = _scope_id(), $ui__input_sel = _unfilled_if($scope0_reason, 2), $fg__input_tab = _filled_guard($scope0_reason, 1);
		$fg__input_tab && $ui__input_sel && _patch_write($scope1_id, "PatchMarkedWrite:tab_content", tab?.content, !_server_guard($scope0_reason, 1));
		_html(`<small>${_text_mark($scope1_id, "#text/0", tab.title, $wg__input_tab, $scope0_reason, 1)}</small>`);
		_if(() => {
			if (input.sel % 2 === i) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : tab.content, {}, 2, 0, 0, $wg__input_tab, $scope0_reason, 1);
				$cg__input_tab && _patch_render($scope2_id, "__tests__/tags/tabs.marko/setup/tab_content#3");
				$wi__input_tab__OR__input_sel && _scope($scope2_id, { _: $wi__input_tab && _scope_with_id($scope1_id) }, "__tests__/tags/tabs.marko", "1:55");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/tabs.marko/shell#2"], $scope0_reason, 0);
		$fg__input_tab && $cg__input_sel && _patch_render($scope1_id, "__tests__/tags/tabs.marko/setup/tab_content#3", "tab_content");
		$cg__input_sel && _patch_render($scope1_id, "__tests__/tags/tabs.marko/setup/input_sel#1");
		_scope($scope1_id, {
			tab_content: _write_if($scope0_reason, 2) && ($ui__input_sel || _unfilled_if($scope0_reason, 1)) && tab?.content,
			"#LoopKey": $ui__input_sel && i,
			_: $wi__input_tab__OR__input_sel && _scope_with_id($scope0_id)
		}, "__tests__/tags/tabs.marko", "1:2", {
			tab_content: ["tab.content", "1:6"],
			"#LoopKey": "1:11"
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/tabs.marko/shell#0", $scope0_reason, 1);
	$fg__input_sel && $cg__input_tab && _patch_render($scope0_id, "__tests__/tags/tabs.marko/setup/input_sel#1", "input_sel");
	_scope($scope0_id, { input_sel: $wi__input_tab && ($ui__input_tab || _unfilled_if($scope0_reason, 2)) && input.sel }, "__tests__/tags/tabs.marko", 0, { input_sel: ["input.sel"] }) || $fg__input_sel && $ui__input_tab && _patch_write($scope0_id, "PatchMarkedWrite:input_sel", input.sel, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b1b%b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/3>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b1b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!><!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_a = _write_if($scope0_reason, 3), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 3), $cg__input_a = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputonNamed_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on && named_default, { p: input.a }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko/var/v#0");
	_var($scope0_id, "#scopeOffset/1", $inputonNamed_scope, "__tests__/template.marko/var/v#0");
	_dynamic_tag($scope0_id, "#text/2", v, {}, 8);
	_set_scope_reason((_return_source(v) | _updates_from($scope0_reason, 1)) << 1 | (_return_source(v) | _updates_from($scope0_reason, 3)) << 3 | _updates_from($scope0_reason, 4) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 2);
	tabs_default({
		sel: input.b,
		tab: attrTag({
			title: v ?? input.a,
			content: _content_resume("__tests__/template.marko/content#1", () => {
				_scope_reason();
				const $scope1_id = _scope_id();
				_html("x");
			}, $scope0_id)
		})
	});
	_patch_child_end();
	(!_client_guard($scope0_reason, 2) || !$cg__input_a) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_a#2", (($fg__input_on ? " input_on" : "") + ($fg__input_a ? " input_a" : "")).slice(1), $scope0_reason, 0);
	!$cg__input_a && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a+v#3", $fg__input_a && "input_a");
	_scope($scope0_id, {
		input_on: $wi__input_a && _unfilled_if($scope0_reason, 0) && input.on,
		input_a: input.a,
		v: $wi__input_a && v,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_a: ["input.a"],
		v: "2:23"
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 2)), $fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
